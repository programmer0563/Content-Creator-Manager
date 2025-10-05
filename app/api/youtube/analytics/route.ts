import { type NextRequest, NextResponse } from "next/server"
import { getYouTubeAnalytics } from "@/lib/youtube-api"

export async function GET(request: NextRequest) {
  try {
    const accessToken = request.cookies.get("youtube_access_token")?.value
    const startDate = request.nextUrl.searchParams.get("startDate") || "2024-01-01"
    const endDate = request.nextUrl.searchParams.get("endDate") || new Date().toISOString().split("T")[0]

    if (!accessToken) {
      return NextResponse.json({ error: "Not authenticated with YouTube" }, { status: 401 })
    }

    const analytics = await getYouTubeAnalytics(accessToken, startDate, endDate)

    return NextResponse.json(analytics)
  } catch (error) {
    console.error("[v0] Failed to fetch YouTube analytics:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
