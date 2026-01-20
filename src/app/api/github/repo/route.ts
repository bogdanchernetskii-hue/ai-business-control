import { NextResponse } from "next/server";
import { github } from "@/lib/github";

export async function GET() {
  try {
    if (!github.isConfigured()) {
      return NextResponse.json(
        { error: "GitHub not configured", configured: false },
        { status: 200 }
      );
    }

    const repo = await github.getRepoInfo();
    const commits = await github.getCommits(5);

    return NextResponse.json({
      configured: true,
      repo: {
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        defaultBranch: repo.default_branch,
        url: repo.html_url,
        updatedAt: repo.updated_at,
      },
      recentCommits: commits,
    });
  } catch (error) {
    console.error("GitHub API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch repository info", configured: true },
      { status: 500 }
    );
  }
}
