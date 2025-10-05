import { type NextRequest, NextResponse } from "next/server"
import { getYouTubeAuthUrl } from "@/lib/youtube-api"

export async function GET(request: NextRequest) {
  try {
    const host = request.headers.get("host") || "localhost:3000"
    const protocol = request.headers.get("x-forwarded-proto") || "http"
    const redirectUri = `${protocol}://${host}/api/youtube/callback`

    const state = crypto.randomUUID() // Generate random state for CSRF protection

    const authUrl = getYouTubeAuthUrl(redirectUri, state)

    // Store state in a cookie for verification in callback
    const response = NextResponse.redirect(authUrl)
    response.cookies.set("youtube_oauth_state", state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 600, // 10 minutes
    })

    return response
  } catch (error) {
    console.error("[v0] YouTube auth error:", error)
    return NextResponse.json({ error: "Failed to initiate YouTube authentication" }, { status: 500 })
  }
}
