import "server-only";
import { unstable_cache } from "next/cache";
import { Octokit } from "octokit";
import { z } from "zod";
import { env } from "cloudflare:workers";
import { site } from "./site";
import {
  mergeContributors,
  parseContributorsMarkdown,
  sortContributors,
  type GitHubContributor,
  type MergedContributor,
} from "./contributors";
import { parseManifest, type ReleaseManifest } from "./manifest";
import { extractEnglishReleaseNotes, summarizeRelease } from "./release-notes";

const assetSchema = z.object({
  name: z.string(),
  size: z.number(),
  download_count: z.number().catch(0),
  browser_download_url: z.string(),
  content_type: z.string().nullable().optional(),
});

const releaseSchema = z.object({
  tag_name: z.string(),
  name: z.string().nullable().optional(),
  body: z.string().nullable().optional(),
  draft: z.boolean().catch(false),
  prerelease: z.boolean().catch(false),
  created_at: z.string(),
  published_at: z.string().nullable().optional(),
  html_url: z.string(),
  author: z
    .object({
      login: z.string(),
      avatar_url: z.string(),
    })
    .nullable()
    .optional(),
  assets: z.array(assetSchema).catch([]),
});

const repoSchema = z.object({
  stargazers_count: z.number(),
  forks_count: z.number(),
  subscribers_count: z.number().catch(0),
  open_issues_count: z.number().catch(0),
  default_branch: z.string(),
  pushed_at: z.string().nullable().optional(),
  html_url: z.string(),
  license: z
    .object({
      spdx_id: z.string().nullable().optional(),
    })
    .nullable()
    .optional(),
});

const apiContributorSchema = z.object({
  login: z.string(),
  avatar_url: z.string(),
  html_url: z.string(),
  contributions: z.number(),
  type: z.string().catch("User"),
});

const commitSchema = z.object({
  sha: z.string(),
  html_url: z.string(),
  author: z
    .object({
      login: z.string(),
      avatar_url: z.string(),
    })
    .nullable()
    .optional(),
  commit: z.object({
    message: z.string(),
    author: z
      .object({
        name: z.string().nullable().optional(),
        date: z.string().nullable().optional(),
      })
      .nullable()
      .optional(),
  }),
});

const workflowRunsSchema = z.object({
  workflow_runs: z.array(
    z.object({
      status: z.string(),
      conclusion: z.string().nullable().optional(),
      html_url: z.string(),
      updated_at: z.string(),
    }),
  ),
});

export type RawRelease = z.infer<typeof releaseSchema>;

export type ReleaseAsset = {
  name: string;
  size: number;
  downloadCount: number;
  url: string;
  contentType: string | null;
};

export type Release = {
  tag: string;
  name: string;
  isPrerelease: boolean;
  publishedAt: string;
  body: string;
  /** English half of the release body, with the language switcher removed. */
  englishBody: string;
  summary: string;
  htmlUrl: string;
  authorLogin: string | null;
  authorAvatarUrl: string | null;
  assets: ReleaseAsset[];
  installer: ReleaseAsset | null;
  installerDownloads: number;
  totalDownloads: number;
};

export type RepoStats = {
  stars: number;
  forks: number;
  watchers: number;
  openIssuesAndPrs: number;
  defaultBranch: string;
  pushedAt: string | null;
  htmlUrl: string;
  license: string | null;
};

export type BuildState = {
  state: "success" | "failure" | "pending" | "unknown";
  label: string;
  url: string;
  updatedAt: string;
};

export type RecentCommit = {
  sha: string;
  shortSha: string;
  message: string;
  authorName: string;
  authorLogin: string | null;
  authorAvatarUrl: string | null;
  date: string | null;
  url: string;
};

export type GitHubSnapshot = {
  repo: RepoStats | null;
  releases: Release[];
  latestRelease: Release | null;
  latestManifest: ReleaseManifest | null;
  installerDownloads: number;
  totalDownloads: number;
  contributors: MergedContributor[];
  creditedContributorCount: number;
  commits: RecentCommit[];
  build: BuildState | null;
  fetchedAt: string;
};

const CACHE_SECONDS = 30 * 60;
const INSTALLER_NAME = "WinRust.exe";

export function normalizeRelease(raw: RawRelease): Release {
  const assets: ReleaseAsset[] = raw.assets.map((asset) => ({
    name: asset.name,
    size: asset.size,
    downloadCount: asset.download_count,
    url: asset.browser_download_url,
    contentType: asset.content_type ?? null,
  }));

  const installer = assets.find((asset) => asset.name === INSTALLER_NAME) ?? null;
  const body = raw.body ?? "";

  return {
    tag: raw.tag_name,
    name: raw.name?.trim() || raw.tag_name,
    isPrerelease: raw.prerelease,
    publishedAt: raw.published_at ?? raw.created_at,
    body,
    englishBody: extractEnglishReleaseNotes(body),
    summary: summarizeRelease(body),
    htmlUrl: raw.html_url,
    authorLogin: raw.author?.login ?? null,
    authorAvatarUrl: raw.author?.avatar_url ?? null,
    assets,
    installer,
    installerDownloads: installer?.downloadCount ?? 0,
    totalDownloads: assets.reduce((sum, asset) => sum + asset.downloadCount, 0),
  };
}

export function sumReleaseDownloads(releases: Release[]) {
  return releases.reduce(
    (totals, release) => ({
      installer: totals.installer + release.installerDownloads,
      all: totals.all + release.totalDownloads,
    }),
    { installer: 0, all: 0 },
  );
}

export function buildStateFromRun(
  run:
    | { status: string; conclusion?: string | null; html_url: string; updated_at: string }
    | undefined,
): BuildState | null {
  if (!run) return null;

  const isSuccess = run.status === "completed" && run.conclusion === "success";
  const isFailure =
    run.status === "completed" &&
    ["failure", "timed_out", "startup_failure", "cancelled"].includes(run.conclusion ?? "");

  return {
    state: isSuccess
      ? "success"
      : isFailure
        ? "failure"
        : run.status === "completed"
          ? "unknown"
          : "pending",
    label: run.status === "completed" ? (run.conclusion ?? "completed") : run.status,
    url: run.html_url,
    updatedAt: run.updated_at,
  };
}

function getGitHubToken() {
  const workerToken = (env as { GITHUB_TOKEN?: string }).GITHUB_TOKEN;
  const processToken = typeof process !== "undefined" ? process.env.GITHUB_TOKEN : undefined;
  return workerToken || processToken || undefined;
}

function createOctokit() {
  return new Octokit({
    auth: getGitHubToken(),
    userAgent: "winrust-web",
  });
}

function reason(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

/** Parse every item that matches the schema and drop malformed ones. */
function parseList<T extends z.ZodType>(schema: T, items: unknown[]): z.infer<T>[] {
  return items.flatMap((item) => {
    const parsed = schema.safeParse(item);
    return parsed.success ? [parsed.data] : [];
  });
}

function logFailure(label: string, result: PromiseSettledResult<unknown>) {
  if (result.status === "rejected") {
    console.error(`[github] ${label} failed: ${reason(result.reason)}`);
  }
}

async function fetchContributorsMarkdown(): Promise<string> {
  const response = await fetch(
    `${site.github.url.replace("github.com", "raw.githubusercontent.com")}/${site.github.branch}/CONTRIBUTORS.md`,
    {
      headers: { "User-Agent": "winrust-web" },
    },
  );
  if (!response.ok) throw new Error(`CONTRIBUTORS.md returned ${response.status}`);
  return response.text();
}

async function fetchManifest(url: string): Promise<ReleaseManifest | null> {
  const response = await fetch(url, {
    headers: { "User-Agent": "winrust-web", Accept: "text/plain" },
  });
  if (!response.ok) return null;
  return parseManifest(await response.text());
}

async function fetchGitHubSnapshot(): Promise<GitHubSnapshot> {
  const octokit = createOctokit();
  const { owner, repo } = site.github;

  const [repoResult, releasesResult, contributorsResult, commitsResult, runsResult, creditsResult] =
    await Promise.allSettled([
      octokit.rest.repos.get({ owner, repo }),
      octokit.paginate(octokit.rest.repos.listReleases, { owner, repo, per_page: 100 }),
      octokit.rest.repos.listContributors({ owner, repo, per_page: 100 }),
      octokit.rest.repos.listCommits({ owner, repo, sha: site.github.branch, per_page: 8 }),
      octokit.rest.actions.listWorkflowRunsForRepo({
        owner,
        repo,
        workflow_id: "build.yml",
        per_page: 1,
      }),
      fetchContributorsMarkdown(),
    ]);

  logFailure("repository", repoResult);
  logFailure("releases", releasesResult);
  logFailure("contributors", contributorsResult);
  logFailure("commits", commitsResult);
  logFailure("workflow runs", runsResult);
  logFailure("CONTRIBUTORS.md", creditsResult);

  // If both core endpoints fail, surface an error so the previous cache entry is kept.
  if (repoResult.status === "rejected" && releasesResult.status === "rejected") {
    throw new Error("GitHub repository and releases endpoints are both unavailable");
  }

  let repoStats: RepoStats | null = null;
  if (repoResult.status === "fulfilled") {
    const parsed = repoSchema.safeParse(repoResult.value.data);
    if (parsed.success) {
      const data = parsed.data;
      repoStats = {
        stars: data.stargazers_count,
        forks: data.forks_count,
        watchers: data.subscribers_count,
        openIssuesAndPrs: data.open_issues_count,
        defaultBranch: data.default_branch,
        pushedAt: data.pushed_at ?? null,
        htmlUrl: data.html_url,
        license: data.license?.spdx_id ?? null,
      };
    }
  }

  let releases: Release[] = [];
  if (releasesResult.status === "fulfilled") {
    const rawReleases = releasesResult.value as unknown[];
    releases = parseList(releaseSchema, rawReleases)
      .filter((release) => !release.draft)
      .map(normalizeRelease)
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  }

  const latestRelease = releases.find((release) => !release.isPrerelease) ?? releases[0] ?? null;

  let latestManifest: ReleaseManifest | null = null;
  const manifestAsset = latestRelease?.assets.find((asset) => asset.name === "manifest.txt");
  if (manifestAsset) {
    try {
      latestManifest = await fetchManifest(manifestAsset.url);
    } catch (error) {
      console.error(`[github] manifest failed: ${reason(error)}`);
    }
  }

  let apiContributors: GitHubContributor[] = [];
  if (contributorsResult.status === "fulfilled") {
    apiContributors = parseList(
      apiContributorSchema,
      contributorsResult.value.data as unknown[],
    ).map((person) => ({
      login: person.login,
      avatarUrl: person.avatar_url,
      htmlUrl: person.html_url,
      contributions: person.contributions,
      type: person.type,
    }));
  }

  const credited =
    creditsResult.status === "fulfilled" ? parseContributorsMarkdown(creditsResult.value) : [];
  const contributors = sortContributors(mergeContributors(apiContributors, credited));

  let commits: RecentCommit[] = [];
  if (commitsResult.status === "fulfilled") {
    commits = parseList(commitSchema, commitsResult.value.data as unknown[]).map((commit) => ({
      sha: commit.sha,
      shortSha: commit.sha.slice(0, 7),
      message: commit.commit.message.split("\n")[0],
      authorName: commit.commit.author?.name ?? commit.author?.login ?? "WinRust contributor",
      authorLogin: commit.author?.login ?? null,
      authorAvatarUrl: commit.author?.avatar_url ?? null,
      date: commit.commit.author?.date ?? null,
      url: commit.html_url,
    }));
  }

  let build: BuildState | null = null;
  if (runsResult.status === "fulfilled") {
    const parsed = workflowRunsSchema.safeParse(runsResult.value.data);
    if (parsed.success) build = buildStateFromRun(parsed.data.workflow_runs[0]);
  }

  const totals = sumReleaseDownloads(releases);

  return {
    repo: repoStats,
    releases,
    latestRelease,
    latestManifest,
    installerDownloads: totals.installer,
    totalDownloads: totals.all,
    contributors,
    creditedContributorCount: credited.length || contributors.length,
    commits,
    build,
    fetchedAt: new Date().toISOString(),
  };
}

export function createEmptySnapshot(): GitHubSnapshot {
  return {
    repo: null,
    releases: [],
    latestRelease: null,
    latestManifest: null,
    installerDownloads: 0,
    totalDownloads: 0,
    contributors: [],
    creditedContributorCount: 0,
    commits: [],
    build: null,
    fetchedAt: new Date().toISOString(),
  };
}

const getCachedSnapshot = unstable_cache(fetchGitHubSnapshot, ["github-snapshot-v2"], {
  revalidate: CACHE_SECONDS,
  tags: ["github"],
});

/**
 * Live repository data, cached in Workers Response Store for 30 minutes.
 * If GitHub is unreachable the last cache entry is kept; a completely cold failure
 * returns an empty snapshot so pages can render their fallback states.
 */
export async function getGitHubSnapshot(): Promise<GitHubSnapshot> {
  try {
    return await getCachedSnapshot();
  } catch (error) {
    console.error(`[github] snapshot unavailable: ${reason(error)}`);
    return createEmptySnapshot();
  }
}
