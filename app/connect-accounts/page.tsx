"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Youtube, Instagram, CheckCircle, ArrowRight, LinkIcon, AlertCircle } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter, useSearchParams } from "next/navigation"

export default function ConnectAccountsPage() {
  const [isConnecting, setIsConnecting] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [channelId, setChannelId] = useState("")
  const [channelIdError, setChannelIdError] = useState("")
  const { user, updateUser } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const youtubeConnected = searchParams.get("youtube_connected")
    const urlChannelId = searchParams.get("channel_id")
    const channelName = searchParams.get("channel_name")
    const errorParam = searchParams.get("error")

    if (errorParam) {
      const errorMessages: Record<string, string> = {
        youtube_auth_failed: "YouTube authentication failed. Please try again.",
        no_code: "No authorization code received from YouTube.",
        invalid_state: "Invalid state parameter. Please try again.",
        token_exchange_failed: "Failed to exchange authorization code for tokens.",
        channel_fetch_failed: "Failed to fetch YouTube channel information.",
        callback_failed: "An error occurred during the callback process.",
      }
      setError(errorMessages[errorParam] || "An unknown error occurred.")
    }

    if (youtubeConnected === "true" && urlChannelId && channelName) {
      updateUser({
        connectedAccounts: {
          ...user?.connectedAccounts,
          youtube: {
            channelId: urlChannelId,
            channelName: decodeURIComponent(channelName),
            connected: true,
          },
        },
      })

      // Clear URL parameters
      window.history.replaceState({}, "", "/connect-accounts")
    }

    if (user?.connectedAccounts?.youtube?.channelId) {
      setChannelId(user.connectedAccounts.youtube.channelId)
    }
  }, [searchParams, updateUser, user?.connectedAccounts])

  const handleConnectYouTube = async () => {
    setIsConnecting("youtube")
    setError(null)

    try {
      // Redirect to YouTube OAuth endpoint
      window.location.href = "/api/youtube/auth"
    } catch (err) {
      console.error("[v0] YouTube connection error:", err)
      setError("Failed to initiate YouTube connection. Please try again.")
      setIsConnecting(null)
    }
  }

  const handleChannelIdSubmit = () => {
    setChannelIdError("")

    // Validate channel ID format (YouTube channel IDs start with UC and are 24 characters)
    if (!channelId.trim()) {
      setChannelIdError("Channel ID is required")
      return
    }

    if (channelId.length !== 24 || !channelId.startsWith("UC")) {
      setChannelIdError("Invalid YouTube Channel ID format. It should start with 'UC' and be 24 characters long.")
      return
    }

    // Update user with channel ID
    updateUser({
      connectedAccounts: {
        ...user?.connectedAccounts,
        youtube: {
          channelId: channelId.trim(),
          channelName: user?.connectedAccounts?.youtube?.channelName || "YouTube Channel",
          connected: true,
        },
      },
    })
  }

  const handleConnectInstagram = async () => {
    setIsConnecting("instagram")
    setError(null)

    // Simulate OAuth flow
    await new Promise((resolve) => setTimeout(resolve, 2000))

    updateUser({
      connectedAccounts: {
        ...user?.connectedAccounts,
        instagram: {
          accountId: "ig123456789",
          username: "my_instagram",
          connected: true,
        },
      },
    })

    setIsConnecting(null)
  }

  const handleContinue = () => {
    if (!user?.connectedAccounts?.youtube?.channelId) {
      setError("Please enter your YouTube Channel ID before continuing")
      return
    }
    router.push("/dashboard")
  }

  const hasConnectedAccounts = !!(
    user?.connectedAccounts?.youtube?.connected || user?.connectedAccounts?.instagram?.connected
  )

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-6">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 blur-3xl animate-pulse delay-1000" />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Connect Your YouTube Channel
          </h1>
          <p className="text-muted-foreground">
            Enter your YouTube Channel ID to unlock analytics and start managing your content
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-lg glass border border-red-500/20 bg-red-500/10"
          >
            <div className="flex items-center space-x-2 text-red-500">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <Card className="glass border-0">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                  <Youtube className="w-6 h-6 text-red-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span>YouTube Channel ID</span>
                    <Badge variant="destructive" className="text-xs">
                      Required
                    </Badge>
                    {user?.connectedAccounts?.youtube?.connected && <CheckCircle className="w-5 h-5 text-green-500" />}
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="channelId">
                  Enter your YouTube Channel ID <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="channelId"
                  placeholder="UC1234567890abcdefghijk"
                  value={channelId}
                  onChange={(e) => {
                    setChannelId(e.target.value)
                    setChannelIdError("")
                  }}
                  className={`glass ${channelIdError ? "border-red-500" : ""}`}
                />
                {channelIdError && <p className="text-xs text-red-500">{channelIdError}</p>}
                <p className="text-xs text-muted-foreground">
                  Your Channel ID starts with "UC" and is 24 characters long. Find it in your YouTube Studio under
                  Settings → Channel → Advanced settings.
                </p>
              </div>

              {user?.connectedAccounts?.youtube?.connected ? (
                <div className="space-y-2">
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Connected</Badge>
                  <p className="text-xs text-muted-foreground">{user.connectedAccounts.youtube.channelName}</p>
                </div>
              ) : (
                <Button onClick={handleChannelIdSubmit} className="w-full gradient-primary text-white">
                  <LinkIcon className="w-4 h-4 mr-2" />
                  Connect Channel
                </Button>
              )}

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or connect via OAuth</span>
                </div>
              </div>

              <Button
                onClick={handleConnectYouTube}
                disabled={isConnecting === "youtube"}
                variant="outline"
                className="w-full glass bg-transparent"
              >
                {isConnecting === "youtube" ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <span>Connecting...</span>
                  </div>
                ) : (
                  <>
                    <Youtube className="w-4 h-4 mr-2 text-red-500" />
                    Connect via Google OAuth
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid md:grid-cols-1 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="glass border-0 h-full">
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-pink-500/10 flex items-center justify-center mx-auto mb-4">
                  <Instagram className="w-8 h-8 text-pink-500" />
                </div>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <span>Instagram</span>
                  {user?.connectedAccounts?.instagram?.connected && <CheckCircle className="w-5 h-5 text-green-500" />}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">
                  Connect your Instagram account to analyze post performance, story views, and follower insights.
                </p>
                {user?.connectedAccounts?.instagram?.connected ? (
                  <div className="space-y-2">
                    <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Connected</Badge>
                    <p className="text-xs text-muted-foreground">@{user.connectedAccounts.instagram.username}</p>
                  </div>
                ) : (
                  <Button
                    onClick={handleConnectInstagram}
                    disabled={isConnecting === "instagram"}
                    className="w-full bg-pink-500 hover:bg-pink-600 text-white"
                  >
                    {isConnecting === "instagram" ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Connecting...</span>
                      </div>
                    ) : (
                      <>
                        <LinkIcon className="w-4 h-4 mr-2" />
                        Connect Instagram
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {hasConnectedAccounts && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button onClick={handleContinue} className="gradient-primary text-white hover:opacity-90 group" size="lg">
              Continue to Dashboard
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
