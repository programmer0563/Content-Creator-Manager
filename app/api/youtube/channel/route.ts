import { type NextRequest, NextResponse } from "next/server"
import { getYouTubeChannel } from "@/lib/youtube-api"

export async function GET(request: NextRequest) {
  try {
    const accessToken = request.cookies.get("youtube_access_token")?.value

    if (!accessToken) {
      return NextResponse.json({ error: "Not authenticated with YouTube" }, { status: 401 })
    }

    const channel = await getYouTubeChannel(accessToken)

    return NextResponse.json(channel)
  } catch (error) {
    console.error("[v0] Failed to fetch YouTube channel:", error)
    return NextResponse.json({ error: "Failed to fetch channel data" }, { status: 500 })
  }
}
