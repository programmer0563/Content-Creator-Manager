import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const code = searchParams.get("code")
    const state = searchParams.get("state")
    const error = searchParams.get("error")

    // Check for OAuth errors
    if (error) {
      console.error("[v0] YouTube OAuth error:", error)
      return NextResponse.redirect(`${request.nextUrl.origin}/connect-accounts?error=youtube_auth_failed`)
    }

    if (!code) {
      return NextResponse.redirect(`${request.nextUrl.origin}/connect-accounts?error=no_code`)
    }

    // Verify state to prevent CSRF
    const savedState = request.cookies.get("youtube_oauth_state")?.value
    if (!savedState || savedState !== state) {
      return NextResponse.redirect(`${request.nextUrl.origin}/connect-accounts?error=invalid_state`)
    }

    // Exchange code for tokens
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        code,
        client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: `${request.nextUrl.origin}/api/youtube/callback`,
        grant_type: "authorization_code",
      }),
    })

    if (!tokenResponse.ok) {
      const errorData = await tokenResponse.json()
      console.error("[v0] Token exchange failed:", errorData)
      return NextResponse.redirect(`${request.nextUrl.origin}/connect-accounts?error=token_exchange_failed`)
    }

    const tokens = await tokenResponse.json()

    // Fetch channel information
    const channelResponse = await fetch(
      "https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true",
      {
        headers: {
          Authorization: `Bearer ${tokens.access_token}`,
        },
      },
    )

    if (!channelResponse.ok) {
      console.error("[v0] Failed to fetch channel info")
      return NextResponse.redirect(`${request.nextUrl.origin}/connect-accounts?error=channel_fetch_failed`)
    }

    const channelData = await channelResponse.json()
    const channel = channelData.items[0]

    // Store tokens and channel info (in a real app, this would be in a database)
    // For now, we'll pass it to the client via URL params
    const response = NextResponse.redirect(
      `${request.nextUrl.origin}/connect-accounts?youtube_connected=true&channel_id=${channel.id}&channel_name=${encodeURIComponent(channel.snippet.title)}`,
    )

    // Store tokens in httpOnly cookies (more secure than localStorage)
    response.cookies.set("youtube_access_token", tokens.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: tokens.expires_in,
    })

    if (tokens.refresh_token) {
      response.cookies.set("youtube_refresh_token", tokens.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 365, // 1 year
      })
    }

    // Clear the state cookie
    response.cookies.delete("youtube_oauth_state")

    return response
  } catch (error) {
    console.error("[v0] YouTube callback error:", error)
    return NextResponse.redirect(`${request.nextUrl.origin}/connect-accounts?error=callback_failed`)
  }
}
