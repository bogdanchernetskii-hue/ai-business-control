import { NextRequest, NextResponse } from "next/server";
import { github } from "@/lib/github";

export async function GET(request: NextRequest) {
  try {
    if (!github.isConfigured()) {
      return NextResponse.json(
        { error: "GitHub not configured", files: [] },
        { status: 200 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const path = searchParams.get("path") || "";

    const files = await github.getContents(path);

    // Sort: directories first, then files
    const sorted = files.sort((a, b) => {
      if (a.type === "dir" && b.type !== "dir") return -1;
      if (a.type !== "dir" && b.type === "dir") return 1;
      return a.name.localeCompare(b.name);
    });

    return NextResponse.json({
      path,
      files: sorted.map((file) => ({
        name: file.name,
        path: file.path,
        type: file.type === "dir" ? "folder" : "file",
        size: file.size,
      })),
    });
  } catch (error) {
    console.error("GitHub API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch files", files: [] },
      { status: 500 }
    );
  }
}
