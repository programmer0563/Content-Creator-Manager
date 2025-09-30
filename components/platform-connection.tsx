"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, Plus, Unlink, RefreshCw } from "lucide-react"

interface PlatformConnectionProps {
  platform: {
    id: string
    name: string
    icon: React.ReactNode
    color: string
    connected: boolean
    username?: string
    followers?: string
    avatar?: string
  }
  onConnect: (platformId: string) => void
  onDisconnect: (platformId: string) => void
}

export function PlatformConnection({ platform, onConnect, onDisconnect }: PlatformConnectionProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleAction = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500)) // Simulate API call

    if (platform.connected) {
      onDisconnect(platform.id)
    } else {
      onConnect(platform.id)
    }
    setIsLoading(false)
  }

  return (
    <motion.div
      className="flex items-center justify-between p-4 rounded-lg glass hover:bg-primary/5 transition-colors"
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-lg bg-gradient-to-r ${platform.color}`}>{platform.icon}</div>
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="font-medium">{platform.name}</h3>
            {platform.connected && (
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                <Check className="w-3 h-3 mr-1" />
                Connected
              </Badge>
            )}
          </div>
          {platform.connected && platform.username && (
            <div className="flex items-center space-x-2 mt-1">
              <Avatar className="h-5 w-5">
                <AvatarImage src={platform.avatar || "/placeholder.svg"} />
                <AvatarFallback className="text-xs">{platform.username.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">@{platform.username}</span>
              {platform.followers && (
                <span className="text-xs text-muted-foreground">• {platform.followers} followers</span>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {platform.connected && (
          <Button variant="outline" size="sm" className="glass bg-transparent" disabled={isLoading}>
            <RefreshCw className="h-3 w-3 mr-1" />
            Sync
          </Button>
        )}
        <Button
          onClick={handleAction}
          variant={platform.connected ? "outline" : "default"}
          size="sm"
          className={
            platform.connected
              ? "glass bg-transparent hover:bg-destructive/10 hover:text-destructive"
              : "gradient-primary text-white"
          }
          disabled={isLoading}
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-3 h-3 border border-current border-t-transparent rounded-full"
            />
          ) : platform.connected ? (
            <>
              <Unlink className="h-3 w-3 mr-1" />
              Disconnect
            </>
          ) : (
            <>
              <Plus className="h-3 w-3 mr-1" />
              Connect
            </>
          )}
        </Button>
      </div>
    </motion.div>
  )
}
