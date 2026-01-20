// GitHub API client

interface GitHubFile {
  name: string;
  path: string;
  type: "file" | "dir";
  size?: number;
  sha: string;
}

interface GitHubCommit {
  sha: string;
  message: string;
  author: string;
  date: string;
}

interface GitHubRepo {
  name: string;
  full_name: string;
  description: string | null;
  default_branch: string;
  html_url: string;
  updated_at: string;
}

class GitHubClient {
  private token: string;
  private owner: string;
  private repo: string;
  private baseUrl = "https://api.github.com";

  constructor() {
    this.token = process.env.GITHUB_TOKEN || "";
    this.owner = process.env.GITHUB_OWNER || "";
    this.repo = process.env.GITHUB_REPO || "";
  }

  private async fetch<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${this.token}`,
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "Agent-Control-App",
      },
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getRepoInfo(): Promise<GitHubRepo> {
    return this.fetch<GitHubRepo>(`/repos/${this.owner}/${this.repo}`);
  }

  async getContents(path: string = ""): Promise<GitHubFile[]> {
    const data = await this.fetch<GitHubFile | GitHubFile[]>(
      `/repos/${this.owner}/${this.repo}/contents/${path}`
    );
    return Array.isArray(data) ? data : [data];
  }

  async getFileContent(path: string): Promise<string> {
    const data = await this.fetch<{ content: string; encoding: string }>(
      `/repos/${this.owner}/${this.repo}/contents/${path}`
    );

    if (data.encoding === "base64") {
      return Buffer.from(data.content, "base64").toString("utf-8");
    }
    return data.content;
  }

  async getCommits(limit: number = 10): Promise<GitHubCommit[]> {
    const data = await this.fetch<Array<{
      sha: string;
      commit: {
        message: string;
        author: { name: string; date: string };
      };
    }>>(`/repos/${this.owner}/${this.repo}/commits?per_page=${limit}`);

    return data.map((commit) => ({
      sha: commit.sha.substring(0, 7),
      message: commit.commit.message.split("\n")[0], // First line only
      author: commit.commit.author.name,
      date: commit.commit.author.date,
    }));
  }

  async searchCode(query: string): Promise<Array<{ path: string; matches: string[] }>> {
    const data = await this.fetch<{
      items: Array<{
        path: string;
        text_matches?: Array<{ fragment: string }>;
      }>;
    }>(`/search/code?q=${encodeURIComponent(query)}+repo:${this.owner}/${this.repo}`);

    return data.items.map((item) => ({
      path: item.path,
      matches: item.text_matches?.map((m) => m.fragment) || [],
    }));
  }

  isConfigured(): boolean {
    return Boolean(this.token && this.owner && this.repo);
  }
}

export const github = new GitHubClient();
export type { GitHubFile, GitHubCommit, GitHubRepo };
