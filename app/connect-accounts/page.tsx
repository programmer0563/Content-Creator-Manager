"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Youtube, Instagram, CheckCircle, ArrowRight, LinkIcon } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

export default function ConnectAccountsPage() {
  const [isConnecting, setIsConnecting] = useState<string | null>(null)
  const { user, updateUser } = useAuth()
  const router = useRouter()

  const handleConnect = async (platform: "youtube" | "instagram") => {
    setIsConnecting(platform)

    // Simulate OAuth flow
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const mockData = {
      youtube: {
        channelId: "UC123456789",
        channelName: "My YouTube Channel",
        connected: true,
      },
      instagram: {
        accountId: "ig123456789",
        username: "my_instagram",
        connected: true,
      },
    }

    updateUser({
      connectedAccounts: {
        ...user?.connectedAccounts,
        [platform]: mockData[platform],
      },
    })

    setIsConnecting(null)
  }

  const handleContinue = () => {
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
            Connect Your Accounts
          </h1>
          <p className="text-muted-foreground">
            Connect at least one platform to unlock analytics and start managing your content
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="glass border-0 h-full">
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                  <Youtube className="w-8 h-8 text-red-500" />
                </div>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <span>YouTube</span>
                  {user?.connectedAccounts?.youtube?.connected && <CheckCircle className="w-5 h-5 text-green-500" />}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">
                  Connect your YouTube channel to track video performance, subscriber growth, and engagement metrics.
                </p>
                {user?.connectedAccounts?.youtube?.connected ? (
                  <div className="space-y-2">
                    <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Connected</Badge>
                    <p className="text-xs text-muted-foreground">{user.connectedAccounts.youtube.channelName}</p>
                  </div>
                ) : (
                  <Button
                    onClick={() => handleConnect("youtube")}
                    disabled={isConnecting === "youtube"}
                    className="w-full bg-red-500 hover:bg-red-600 text-white"
                  >
                    {isConnecting === "youtube" ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Connecting...</span>
                      </div>
                    ) : (
                      <>
                        <LinkIcon className="w-4 h-4 mr-2" />
                        Connect YouTube
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>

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
                    onClick={() => handleConnect("instagram")}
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
