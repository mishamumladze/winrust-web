export type GitHubContributor = {
  login: string;
  avatarUrl: string;
  htmlUrl: string;
  contributions: number;
  type: string;
};

export type CreditedContributor = {
  login: string;
  note: string;
};

export type MergedContributor = {
  login: string;
  avatarUrl: string;
  htmlUrl: string;
  /** GitHub's contribution count, or null for people credited only through co-authored work. */
  contributions: number | null;
  /** Pull requests, role or credit from CONTRIBUTORS.md. */
  note: string | null;
  isMaintainer: boolean;
  inContributorsApi: boolean;
};

const MAINTAINER_LOGINS = new Set(["lemxy", "valkyrieos", "mishamumladze", "theguy000"]);

/**
 * CONTRIBUTORS.md is the project's fuller credit record: it includes people whose work
 * arrived through co-authored commits, which GitHub's contributors API does not count.
 * Rows look like: | [@login](https://github.com/login) | #123 a fix |
 */
export function parseContributorsMarkdown(markdown: string): CreditedContributor[] {
  const credited: CreditedContributor[] = [];
  const seen = new Set<string>();
  const rowPattern = /^\|\s*\[@([^\]]+)\]\(([^)]+)\)\s*\|\s*(.*?)\s*\|\s*$/gm;

  for (const match of markdown.matchAll(rowPattern)) {
    const login = match[1].trim();
    const note = match[3].replace(/\s+/g, " ").trim();
    const key = login.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    credited.push({ login, note });
  }

  return credited;
}

export function isMaintainer(login: string, note?: string | null) {
  return (
    MAINTAINER_LOGINS.has(login.toLowerCase()) || Boolean(note && /\bmaintainer\b/i.test(note))
  );
}

export function mergeContributors(
  apiContributors: GitHubContributor[],
  credited: CreditedContributor[],
): MergedContributor[] {
  const merged = new Map<string, MergedContributor>();

  for (const person of apiContributors) {
    const key = person.login.toLowerCase();
    merged.set(key, {
      login: person.login,
      avatarUrl: person.avatarUrl,
      htmlUrl: person.htmlUrl,
      contributions: person.contributions,
      note: null,
      isMaintainer: isMaintainer(person.login),
      inContributorsApi: true,
    });
  }

  for (const credit of credited) {
    const key = credit.login.toLowerCase();
    const existing = merged.get(key);

    if (existing) {
      existing.note = credit.note || existing.note;
      existing.isMaintainer = existing.isMaintainer || isMaintainer(credit.login, credit.note);
      continue;
    }

    merged.set(key, {
      login: credit.login,
      avatarUrl: `https://github.com/${encodeURIComponent(credit.login)}.png?size=160`,
      htmlUrl: `https://github.com/${encodeURIComponent(credit.login)}`,
      contributions: null,
      note: credit.note || null,
      isMaintainer: isMaintainer(credit.login, credit.note),
      inContributorsApi: false,
    });
  }

  return [...merged.values()];
}

/**
 * Maintainers first, then people with GitHub contribution counts (highest first),
 * then credited-only contributors alphabetically.
 */
export function sortContributors(contributors: MergedContributor[]): MergedContributor[] {
  return [...contributors].sort((a, b) => {
    if (a.isMaintainer !== b.isMaintainer) return a.isMaintainer ? -1 : 1;

    if (a.contributions !== null && b.contributions !== null) {
      if (b.contributions !== a.contributions) return b.contributions - a.contributions;
      return a.login.localeCompare(b.login, "en", { sensitivity: "base" });
    }

    if (a.contributions !== null) return -1;
    if (b.contributions !== null) return 1;

    return a.login.localeCompare(b.login, "en", { sensitivity: "base" });
  });
}
