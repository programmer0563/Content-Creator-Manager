"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { TypewriterText } from "@/components/typewriter-text"
import { AnimatedChart } from "@/components/animated-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  Heart,
  MessageCircle,
  Target,
  Zap,
  Download,
  RefreshCw,
  Sparkles,
  Youtube,
  Instagram,
  LinkIcon,
  BarChart3,
  Loader2,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useYouTubeChannel, useYouTubeVideos, useYouTubeAnalytics } from "@/hooks/use-youtube-data"

export default function AnalyticsPage() {
  const { user, hasConnectedAccounts } = useAuth()
  const router = useRouter()
  const [selectedTimeframe, setSelectedTimeframe] = useState("7d")
  const [showAIInsights, setShowAIInsights] = useState(false)
  const [currentInsightIndex, setCurrentInsightIndex] = useState(0)

  const { data: channelData, isLoading: channelLoading } = useYouTubeChannel()
  const { data: videosData, isLoading: videosLoading } = useYouTubeVideos(10)
  const { data: analyticsData, isLoading: analyticsLoading } = useYouTubeAnalytics()

  useEffect(() => {
    if (user && (!hasConnectedAccounts || !user.connectedAccounts?.youtube?.channelId)) {
      router.push("/connect-accounts")
    }
  }, [user, hasConnectedAccounts, router])

  const getConnectedPlatforms = () => {
    const platforms = []
    if (user?.connectedAccounts?.youtube?.connected) platforms.push("YouTube")
    if (user?.connectedAccounts?.instagram?.connected) platforms.push("Instagram")
    return platforms
  }

  const connectedPlatforms = getConnectedPlatforms()

  const overallGrowthData = [
    { name: "Jan", followers: 1200, engagement: 850, reach: 15000 },
    { name: "Feb", followers: 1800, engagement: 1200, reach: 22000 },
    { name: "Mar", followers: 2400, engagement: 1800, reach: 35000 },
    { name: "Apr", followers: 3200, engagement: 2400, reach: 48000 },
    { name: "May", followers: 4100, engagement: 3100, reach: 62000 },
    { name: "Jun", followers: 5200, engagement: 3800, reach: 78000 },
    { name: "Jul", followers: 6800, engagement: 4900, reach: 95000 },
  ]

  const platformGrowthData = [
    { name: "Jan", Instagram: 800, YouTube: 200 },
    { name: "Feb", Instagram: 1200, YouTube: 350 },
    { name: "Mar", Instagram: 1600, YouTube: 500 },
    { name: "Apr", Instagram: 2100, YouTube: 700 },
    { name: "May", Instagram: 2700, YouTube: 900 },
    { name: "Jun", Instagram: 3400, YouTube: 1200 },
    { name: "Jul", Instagram: 4200, YouTube: 1600 },
  ]

  const getTopPerformingPosts = () => {
    const posts = []

    if (user?.connectedAccounts?.youtube?.connected && videosData && videosData.length > 0) {
      // Sort videos by view count and take top 2
      const topVideos = [...videosData]
        .sort((a, b) => Number.parseInt(b.statistics.viewCount) - Number.parseInt(a.statistics.viewCount))
        .slice(0, 2)

      topVideos.forEach((video) => {
        posts.push({
          title: video.title,
          platform: "YouTube",
          engagement: Number.parseInt(video.statistics.likeCount) + Number.parseInt(video.statistics.commentCount),
          reach: Number.parseInt(video.statistics.viewCount),
          growth: "+15%", // Mock growth percentage
          trend: "up" as const,
        })
      })
    }

    if (user?.connectedAccounts?.instagram?.connected) {
      posts.push(
        {
          title: "Summer Collection Launch",
          platform: "Instagram",
          engagement: 12500,
          reach: 45000,
          growth: "+24%",
          trend: "up" as const,
        },
        {
          title: "Behind the Scenes Story",
          platform: "Instagram",
          engagement: 8900,
          reach: 32000,
          growth: "+18%",
          trend: "up" as const,
        },
      )
    }

    return posts
  }

  const topPerformingPosts = getTopPerformingPosts()

  const getAIInsights = () => {
    const insights = []

    if (user?.connectedAccounts?.youtube?.connected && videosData && videosData.length > 0) {
      const avgViews =
        videosData.reduce((sum, v) => sum + Number.parseInt(v.statistics.viewCount), 0) / videosData.length
      insights.push(
        `Your YouTube videos average ${Math.round(avgViews).toLocaleString()} views, showing consistent audience engagement.`,
        "Tutorial and educational content generates 40% more subscriber growth than other content types.",
      )
    }

    if (user?.connectedAccounts?.instagram?.connected) {
      insights.push(
        "Your Instagram engagement rate has increased by 24% this month, primarily driven by video content.",
        "Instagram Stories show 89% higher engagement when posted between 6-8 PM.",
      )
    }

    if (connectedPlatforms.length > 1) {
      insights.push("Cross-platform content strategy shows 35% better overall engagement rates.")
    }

    return insights
  }

  const aiInsights = getAIInsights()

  useEffect(() => {
    if (aiInsights.length > 0) {
      const timer = setTimeout(() => {
        setShowAIInsights(true)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [aiInsights.length])

  useEffect(() => {
    if (showAIInsights && currentInsightIndex < aiInsights.length - 1) {
      const timer = setTimeout(() => {
        setCurrentInsightIndex(currentInsightIndex + 1)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [showAIInsights, currentInsightIndex, aiInsights.length])

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
    return num.toString()
  }

  const stats = [
    {
      title: "Total Followers",
      value: channelData ? formatNumber(Number.parseInt(channelData.statistics.subscriberCount)) : "...",
      change: "+12.5%",
      trend: "up",
      icon: Users,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Total Reach",
      value: channelData ? formatNumber(Number.parseInt(channelData.statistics.viewCount)) : "...",
      change: "+18.2%",
      trend: "up",
      icon: Eye,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Engagement Rate",
      value: analyticsData ? `${((analyticsData.likes / analyticsData.views) * 100).toFixed(1)}%` : "...",
      change: "+2.1%",
      trend: "up",
      icon: Heart,
      color: "from-red-500 to-orange-500",
    },
    {
      title: "Avg. Interactions",
      value: analyticsData
        ? formatNumber(Math.round((analyticsData.likes + analyticsData.comments) / (videosData?.length || 1)))
        : "...",
      change: "+15.8%",
      trend: "up",
      icon: MessageCircle,
      color: "from-green-500 to-emerald-500",
    },
  ]

  const isLoadingData = channelLoading || videosLoading || analyticsLoading

  if (!hasConnectedAccounts || !user?.connectedAccounts?.youtube?.channelId) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <main className="p-6">
          <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-md"
            >
              <Card className="glass border-0 p-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-6">
                  <BarChart3 className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
                  Channel ID Required
                </h2>
                <p className="text-muted-foreground mb-6">
                  To access analytics, you need to enter your YouTube Channel ID so we can collect and analyze your
                  content performance data with accurate information.
                </p>
                <div className="flex flex-col space-y-3 mb-6">
                  <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Youtube className="h-4 w-4 text-red-500" />
                      <span>YouTube Channel ID Required</span>
                    </div>
                  </div>
                </div>
                <Link href="/connect-accounts">
                  <Button className="gradient-primary text-white hover:opacity-90 group">
                    <LinkIcon className="w-4 h-4 mr-2" />
                    Enter Channel ID
                  </Button>
                </Link>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Analytics Dashboard
              </h1>
              <div className="flex items-center space-x-2 mt-1">
                <p className="text-muted-foreground">Track your content performance and audience growth</p>
                <div className="flex items-center space-x-1">
                  {connectedPlatforms.map((platform) => (
                    <Badge key={platform} variant="secondary" className="text-xs">
                      {platform === "YouTube" && <Youtube className="w-3 h-3 mr-1 text-red-500" />}
                      {platform === "Instagram" && <Instagram className="w-3 h-3 mr-1 text-pink-500" />}
                      {platform}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger className="w-32 glass border-0 focus:ring-2 focus:ring-primary/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass border-0">
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 3 months</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" className="glass bg-transparent" disabled={isLoadingData}>
                {isLoadingData ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <RefreshCw className="h-4 w-4 mr-2" />
                )}
                Refresh
              </Button>
              <Button variant="outline" size="sm" className="glass bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="glass border-0 hover:shadow-lg transition-all duration-300">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                      <stat.icon className="h-4 w-4 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge
                        variant="secondary"
                        className={`text-xs ${
                          stat.trend === "up"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                        }`}
                      >
                        {stat.trend === "up" ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : (
                          <TrendingDown className="w-3 h-3 mr-1" />
                        )}
                        {stat.change}
                      </Badge>
                      <p className="text-xs text-muted-foreground">vs last period</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Overall Growth Chart */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <Card className="glass border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-accent">
                      <TrendingUp className="h-4 w-4 text-white" />
                    </div>
                    <span>Overall Growth</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <AnimatedChart
                      data={overallGrowthData}
                      type="area"
                      dataKey="followers"
                      color="#3b82f6"
                      gradientId="overallGradient"
                      delay={1000}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Platform Growth Chart */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <Card className="glass border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                      <Target className="h-4 w-4 text-white" />
                    </div>
                    <span>Platform Growth</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <AnimatedChart
                      data={platformGrowthData}
                      type="line"
                      dataKey={connectedPlatforms.includes("Instagram") ? "Instagram" : "YouTube"}
                      color="#e91e63"
                      gradientId="platformGradient"
                      delay={1500}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* AI Insights and Top Posts */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* AI Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="lg:col-span-2"
            >
              <Card className="glass border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg gradient-primary">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <span>AI-Powered Insights</span>
                    <Badge variant="secondary" className="ml-2">
                      Beta
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {showAIInsights && aiInsights.length > 0 && (
                    <div className="space-y-3">
                      {aiInsights.slice(0, currentInsightIndex + 1).map((insight, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.5 }}
                          className="flex items-start space-x-3 p-3 rounded-lg glass hover:bg-primary/5 transition-colors"
                        >
                          <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent mt-2 flex-shrink-0" />
                          <div className="flex-1">
                            {index === currentInsightIndex ? (
                              <TypewriterText
                                text={insight}
                                delay={0}
                                speed={30}
                                className="text-sm text-muted-foreground"
                              />
                            ) : (
                              <p className="text-sm text-muted-foreground">{insight}</p>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                  {!showAIInsights && (
                    <div className="flex items-center justify-center py-8">
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        >
                          <Zap className="h-5 w-5" />
                        </motion.div>
                        <span>Analyzing your content performance...</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Top Performing Posts */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
              <Card className="glass border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                      <TrendingUp className="h-4 w-4 text-white" />
                    </div>
                    <span>Top Posts</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {topPerformingPosts.length > 0 ? (
                    topPerformingPosts.map((post, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 + index * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-lg glass hover:bg-primary/5 transition-colors"
                      >
                        <div className="flex-1">
                          <h4 className="font-medium text-sm line-clamp-1">{post.title}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {post.platform === "YouTube" && <Youtube className="w-3 h-3 mr-1 text-red-500" />}
                              {post.platform === "Instagram" && <Instagram className="w-3 h-3 mr-1 text-pink-500" />}
                              {post.platform}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {post.engagement.toLocaleString()} eng.
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              post.trend === "up"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
                            }`}
                          >
                            {post.trend === "up" ? (
                              <TrendingUp className="w-3 h-3 mr-1" />
                            ) : (
                              <TrendingDown className="w-3 h-3 mr-1" />
                            )}
                            {post.growth}
                          </Badge>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p className="text-sm">No posts data available yet.</p>
                      <p className="text-xs mt-1">Connect more accounts to see performance data.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
