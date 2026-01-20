"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface FileItem {
  name: string;
  path: string;
  type: "file" | "folder";
  size?: number;
}

interface Commit {
  sha: string;
  message: string;
  author: string;
  date: string;
}

interface RepoInfo {
  configured: boolean;
  repo?: {
    name: string;
    fullName: string;
    description: string | null;
    defaultBranch: string;
    url: string;
    updatedAt: string;
  };
  recentCommits?: Commit[];
  error?: string;
}

export default function CodePage() {
  const [repoInfo, setRepoInfo] = useState<RepoInfo | null>(null);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [currentPath, setCurrentPath] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch repo info
  useEffect(() => {
    fetch("/api/github/repo")
      .then((res) => res.json())
      .then((data) => {
        setRepoInfo(data);
        if (data.error && data.configured) {
          setError(data.error);
        }
      })
      .catch((err) => setError(err.message));
  }, []);

  // Fetch files
  useEffect(() => {
    setLoading(true);
    fetch(`/api/github/files?path=${encodeURIComponent(currentPath)}`)
      .then((res) => res.json())
      .then((data) => {
        setFiles(data.files || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [currentPath]);

  const navigateToFolder = (path: string) => {
    setCurrentPath(path);
  };

  const navigateUp = () => {
    const parts = currentPath.split("/");
    parts.pop();
    setCurrentPath(parts.join("/"));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 1) return "just now";
    if (hours < 24) return `${hours} hours ago`;
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  const formatSize = (bytes?: number) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // Not configured state
  if (repoInfo && !repoInfo.configured) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold">Code</h1>
          <p className="text-muted-foreground">
            Browse and manage your GitHub repositories
          </p>
        </div>

        <Card className="border-yellow-500/50">
          <CardHeader>
            <CardTitle className="text-base text-yellow-500">
              GitHub Not Configured
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              To view your code, you need to configure GitHub integration.
            </p>
            <div className="rounded-lg bg-muted p-4 font-mono text-sm">
              <p className="text-muted-foreground"># Add to .env.local:</p>
              <p>GITHUB_TOKEN=ghp_your_token</p>
              <p>GITHUB_OWNER=your_username</p>
              <p>GITHUB_REPO=ai-business-control</p>
            </div>
            <p className="text-xs text-muted-foreground">
              Get a token at: github.com/settings/tokens
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Code</h1>
          <p className="text-muted-foreground">
            Browse and manage your GitHub repositories
          </p>
        </div>
        <Button onClick={() => window.location.reload()}>
          <SyncIcon className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      {/* Error state */}
      {error && (
        <Card className="border-red-500/50">
          <CardContent className="py-4">
            <p className="text-sm text-red-500">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Repository Info */}
      {repoInfo?.repo && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GitHubIcon className="h-6 w-6" />
                <div>
                  <CardTitle className="text-base">{repoInfo.repo.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {repoInfo.repo.fullName}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{repoInfo.repo.defaultBranch}</Badge>
                <Badge className="bg-green-500/20 text-green-400">Connected</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-6 text-sm">
              <div>
                <span className="text-muted-foreground">Last update:</span>{" "}
                <span className="font-medium">
                  {formatDate(repoInfo.repo.updatedAt)}
                </span>
              </div>
              <a
                href={repoInfo.repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                Open on GitHub
              </a>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* File Tree */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Files</CardTitle>
              {currentPath && (
                <Button variant="ghost" size="sm" onClick={navigateUp}>
                  <ArrowUpIcon className="mr-1 h-4 w-4" />
                  Up
                </Button>
              )}
            </div>
            {currentPath && (
              <p className="text-xs text-muted-foreground font-mono">
                /{currentPath}
              </p>
            )}
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              </div>
            ) : files.length === 0 ? (
              <p className="text-center text-sm text-muted-foreground py-8">
                No files found
              </p>
            ) : (
              <div className="space-y-1 font-mono text-sm">
                {files.map((file) => (
                  <div
                    key={file.path}
                    className="flex items-center gap-2 rounded px-2 py-1.5 hover:bg-muted cursor-pointer"
                    onClick={() =>
                      file.type === "folder" && navigateToFolder(file.path)
                    }
                  >
                    {file.type === "folder" ? (
                      <FolderIcon className="h-4 w-4 text-yellow-500" />
                    ) : (
                      <FileIcon className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className={file.type === "folder" ? "font-medium" : ""}>
                      {file.name}
                    </span>
                    {file.size !== undefined && file.type === "file" && (
                      <span className="ml-auto text-xs text-muted-foreground">
                        {formatSize(file.size)}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Commits */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Commits</CardTitle>
          </CardHeader>
          <CardContent>
            {repoInfo?.recentCommits ? (
              <div className="space-y-4">
                {repoInfo.recentCommits.map((commit) => (
                  <div key={commit.sha} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <code className="text-xs text-blue-400">{commit.sha}</code>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(commit.date)}
                      </span>
                    </div>
                    <p className="text-sm truncate">{commit.message}</p>
                    <p className="text-xs text-muted-foreground">{commit.author}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Loading commits...</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Search Code</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search for functions, classes, or text..."
              className="flex-1 rounded-lg border border-input bg-background px-4 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button>Search</Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Agents can search this codebase via API at{" "}
            <code className="text-blue-400">/api/github/files</code>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function SyncIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  );
}

function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
  );
}

function FolderIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M2 6a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" />
    </svg>
  );
}

function FileIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
  );
}
