"use client"

import { useState, useEffect } from "react"

export interface YouTubeChannelData {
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

export interface YouTubeVideoData {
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

export interface YouTubeAnalyticsData {
  views: number
  likes: number
  comments: number
  subscribers: number
  estimatedMinutesWatched: number
  averageViewDuration: number
}

export function useYouTubeChannel() {
  const [data, setData] = useState<YouTubeChannelData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchChannel = async () => {
      try {
        const response = await fetch("/api/youtube/channel")
        if (!response.ok) {
          throw new Error("Failed to fetch channel data")
        }
        const channelData = await response.json()
        setData(channelData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setIsLoading(false)
      }
    }

    fetchChannel()
  }, [])

  return { data, isLoading, error }
}

export function useYouTubeVideos(maxResults = 10) {
  const [data, setData] = useState<YouTubeVideoData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch(`/api/youtube/videos?maxResults=${maxResults}`)
        if (!response.ok) {
          throw new Error("Failed to fetch videos")
        }
        const videosData = await response.json()
        setData(videosData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setIsLoading(false)
      }
    }

    fetchVideos()
  }, [maxResults])

  return { data, isLoading, error }
}

export function useYouTubeAnalytics(startDate?: string, endDate?: string) {
  const [data, setData] = useState<YouTubeAnalyticsData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const params = new URLSearchParams()
        if (startDate) params.append("startDate", startDate)
        if (endDate) params.append("endDate", endDate)

        const response = await fetch(`/api/youtube/analytics?${params.toString()}`)
        if (!response.ok) {
          throw new Error("Failed to fetch analytics")
        }
        const analyticsData = await response.json()
        setData(analyticsData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setIsLoading(false)
      }
    }

    fetchAnalytics()
  }, [startDate, endDate])

  return { data, isLoading, error }
}
