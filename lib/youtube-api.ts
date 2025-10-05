// YouTube Data API v3 integration utilities

export interface YouTubeChannel {
  id: string
  title: string
  description: string
  customUrl: string
  thumbnails: {
    default: string
    medium: string
    high: string
  }
  statistics: {
    viewCount: string
    subscriberCount: string
    videoCount: string
  }
}

export interface YouTubeVideo {
  id: string
  title: string
  description: string
  publishedAt: string
  thumbnails: {
    default: string
    medium: string
    high: string
  }
  statistics: {
    viewCount: string
    likeCount: string
    commentCount: string
  }
}

export interface YouTubeAnalytics {
  views: number
  likes: number
  comments: number
  subscribers: number
  estimatedMinutesWatched: number
  averageViewDuration: number
}

/**
 * Fetch YouTube channel information
 */
export async function getYouTubeChannel(accessToken: string): Promise<YouTubeChannel> {
  const response = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&mine=true", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!response.ok) {
    throw new Error("Failed to fetch YouTube channel")
  }

  const data = await response.json()
  const channel = data.items[0]

  return {
    id: channel.id,
    title: channel.snippet.title,
    description: channel.snippet.description,
    customUrl: channel.snippet.customUrl || "",
    thumbnails: {
      default: channel.snippet.thumbnails.default.url,
      medium: channel.snippet.thumbnails.medium.url,
      high: channel.snippet.thumbnails.high.url,
    },
    statistics: {
      viewCount: channel.statistics.viewCount,
      subscriberCount: channel.statistics.subscriberCount,
      videoCount: channel.statistics.videoCount,
    },
  }
}

/**
 * Fetch recent YouTube videos
 */
export async function getYouTubeVideos(accessToken: string, maxResults = 10): Promise<YouTubeVideo[]> {
  // First, get the channel's uploads playlist ID
  const channelResponse = await fetch("https://www.googleapis.com/youtube/v3/channels?part=contentDetails&mine=true", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!channelResponse.ok) {
    throw new Error("Failed to fetch YouTube channel")
  }

  const channelData = await channelResponse.json()
  const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads

  // Get videos from the uploads playlist
  const playlistResponse = await fetch(
    `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=${maxResults}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )

  if (!playlistResponse.ok) {
    throw new Error("Failed to fetch YouTube videos")
  }

  const playlistData = await playlistResponse.json()
  const videoIds = playlistData.items.map((item: any) => item.snippet.resourceId.videoId).join(",")

  // Get video statistics
  const videosResponse = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoIds}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  )

  if (!videosResponse.ok) {
    throw new Error("Failed to fetch video statistics")
  }

  const videosData = await videosResponse.json()

  return videosData.items.map((video: any) => ({
    id: video.id,
    title: video.snippet.title,
    description: video.snippet.description,
    publishedAt: video.snippet.publishedAt,
    thumbnails: {
      default: video.snippet.thumbnails.default.url,
      medium: video.snippet.thumbnails.medium.url,
      high: video.snippet.thumbnails.high.url,
    },
    statistics: {
      viewCount: video.statistics.viewCount || "0",
      likeCount: video.statistics.likeCount || "0",
      commentCount: video.statistics.commentCount || "0",
    },
  }))
}

/**
 * Fetch YouTube Analytics data
 */
export async function getYouTubeAnalytics(
  accessToken: string,
  startDate: string,
  endDate: string,
): Promise<YouTubeAnalytics> {
  // Note: YouTube Analytics API requires separate OAuth scope
  // For now, we'll aggregate from channel and video statistics
  const channel = await getYouTubeChannel(accessToken)
  const videos = await getYouTubeVideos(accessToken, 50)

  const totalViews = videos.reduce((sum, video) => sum + Number.parseInt(video.statistics.viewCount), 0)
  const totalLikes = videos.reduce((sum, video) => sum + Number.parseInt(video.statistics.likeCount), 0)
  const totalComments = videos.reduce((sum, video) => sum + Number.parseInt(video.statistics.commentCount), 0)

  return {
    views: totalViews,
    likes: totalLikes,
    comments: totalComments,
    subscribers: Number.parseInt(channel.statistics.subscriberCount),
    estimatedMinutesWatched: 0, // Requires YouTube Analytics API
    averageViewDuration: 0, // Requires YouTube Analytics API
  }
}

/**
 * Generate YouTube OAuth URL
 */
export function getYouTubeAuthUrl(redirectUri: string, state?: string): string {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID

  if (!clientId) {
    throw new Error("Google Client ID not configured")
  }

  const scopes = [
    "https://www.googleapis.com/auth/youtube.readonly",
    "https://www.googleapis.com/auth/youtube.force-ssl",
  ]

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: scopes.join(" "),
    access_type: "offline",
    prompt: "consent",
    ...(state && { state }),
  })

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
}
