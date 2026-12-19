import { describe, expect, it } from "vitest";
import {
  isMaintainer,
  mergeContributors,
  parseContributorsMarkdown,
  sortContributors,
  type GitHubContributor,
} from "../lib/contributors";

const markdown = `# Contributors

| Contributor | Pull requests or role |
|---|---|
| [@2sulraw](https://github.com/2sulraw) | #180 middle click opens a folder in a background tab |
| [@Lemxy](https://github.com/Lemxy) | Project maintainer |
| [@ValkyrieOS](https://github.com/ValkyrieOS) | Project maintainer; #496, #497 |
| [@cute-johnny](https://github.com/cute-johnny) | #181 the Start button in the far left corner |
`;

const api: GitHubContributor[] = [
  {
    login: "Lemxy",
    avatarUrl: "https://avatars/lemxy",
    htmlUrl: "https://github.com/Lemxy",
    contributions: 404,
    type: "User",
  },
  {
    login: "2sulraw",
    avatarUrl: "https://avatars/2sulraw",
    htmlUrl: "https://github.com/2sulraw",
    contributions: 1,
    type: "User",
  },
  {
    login: "ValkyrieOS",
    avatarUrl: "https://avatars/valkyrie",
    htmlUrl: "https://github.com/ValkyrieOS",
    contributions: 3,
    type: "User",
  },
];

describe("parseContributorsMarkdown", () => {
  it("reads credited logins and notes, ignoring the header and divider", () => {
    const credited = parseContributorsMarkdown(markdown);
    expect(credited.map((person) => person.login)).toEqual([
      "2sulraw",
      "Lemxy",
      "ValkyrieOS",
      "cute-johnny",
    ]);
    expect(credited[0].note).toContain("#180");
    expect(credited[3].note).toBe("#181 the Start button in the far left corner");
  });

  it("deduplicates repeated logins case-insensitively", () => {
    const duplicate =
      "| [@Someone](https://github.com/Someone) | first |\n| [@someone](https://github.com/someone) | second |";
    expect(parseContributorsMarkdown(duplicate)).toHaveLength(1);
  });
});

describe("mergeContributors and sortContributors", () => {
  const merged = sortContributors(mergeContributors(api, parseContributorsMarkdown(markdown)));

  it("credits contributors missing from GitHub's contributors API", () => {
    expect(merged.map((person) => person.login)).toContain("cute-johnny");
    const cute = merged.find((person) => person.login === "cute-johnny")!;
    expect(cute.contributions).toBeNull();
    expect(cute.inContributorsApi).toBe(false);
    expect(cute.avatarUrl).toBe("https://github.com/cute-johnny.png?size=160");
  });

  it("keeps GitHub counts and adds notes from CONTRIBUTORS.md", () => {
    const twoSulraw = merged.find((person) => person.login === "2sulraw")!;
    expect(twoSulraw.contributions).toBe(1);
    expect(twoSulraw.avatarUrl).toBe("https://avatars/2sulraw");
    expect(twoSulraw.note).toContain("#180");
    expect(twoSulraw.inContributorsApi).toBe(true);
  });

  it("puts maintainers first, then counted contributors, then credited-only people", () => {
    expect(merged.slice(0, 2).every((person) => person.isMaintainer)).toBe(true);
    expect(merged[2].login).toBe("2sulraw");
    expect(merged[3].login).toBe("cute-johnny");
  });

  it("recognises maintainers by login or note", () => {
    expect(isMaintainer("lemxy")).toBe(true);
    expect(isMaintainer("valkyrieos")).toBe(true);
    expect(isMaintainer("mishamumladze")).toBe(true);
    expect(isMaintainer("theguy000")).toBe(true);
    expect(isMaintainer("someone", "Project maintainer; #1")).toBe(true);
    expect(isMaintainer("2sulraw", "#180 a fix")).toBe(false);
  });
});
