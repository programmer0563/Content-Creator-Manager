import { type NextRequest, NextResponse } from "next/server"
import { getYouTubeVideos } from "@/lib/youtube-api"

export async function GET(request: NextRequest) {
  try {
    const accessToken = request.cookies.get("youtube_access_token")?.value
    const maxResults = Number.parseInt(request.nextUrl.searchParams.get("maxResults") || "10")

    if (!accessToken) {
      return NextResponse.json({ error: "Not authenticated with YouTube" }, { status: 401 })
    }

    const videos = await getYouTubeVideos(accessToken, maxResults)

    return NextResponse.json(videos)
  } catch (error) {
    console.error("[v0] Failed to fetch YouTube videos:", error)
    return NextResponse.json({ error: "Failed to fetch videos" }, { status: 500 })
  }
}
