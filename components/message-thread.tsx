"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronRight, Send, Heart, Smile, Clock, Instagram, Youtube, Twitter } from "lucide-react"

interface Message {
  id: string
  content: string
  sender: "user" | "audience"
  timestamp: string
  platform: string
  senderName: string
  senderAvatar?: string
  isNew?: boolean
}

interface MessageThreadProps {
  thread: {
    id: string
    title: string
    platform: string
    lastMessage: string
    timestamp: string
    unreadCount: number
    messages: Message[]
    participantName: string
    participantAvatar?: string
  }
  isExpanded: boolean
  onToggle: () => void
}

const platformIcons = {
  Instagram: Instagram,
  YouTube: Youtube,
  Twitter: Twitter,
}

const quickReplies = [
  "Thank you so much! 💕",
  "I'm glad you enjoyed it!",
  "Thanks for watching!",
  "Great question! Let me get back to you.",
  "I appreciate your support!",
  "That's a fantastic idea!",
]

export function MessageThread({ thread, isExpanded, onToggle }: MessageThreadProps) {
  const [newMessage, setNewMessage] = useState("")
  const [selectedQuickReply, setSelectedQuickReply] = useState<string | null>(null)
  const PlatformIcon = platformIcons[thread.platform as keyof typeof platformIcons]

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Here you would typically send the message to your backend
      console.log("Sending message:", newMessage)
      setNewMessage("")
    }
  }

  const handleQuickReply = (reply: string) => {
    setSelectedQuickReply(reply)
    setNewMessage(reply)
    setTimeout(() => setSelectedQuickReply(null), 200)
  }

  return (
    <Card className="glass border-0 overflow-hidden">
      <motion.div
        className="p-4 cursor-pointer hover:bg-primary/5 transition-colors"
        onClick={onToggle}
        whileHover={{ x: 5 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <motion.div animate={{ rotate: isExpanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
              {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </motion.div>
            <Avatar className="h-10 w-10">
              <AvatarImage src={thread.participantAvatar || "/placeholder.svg"} />
              <AvatarFallback className="gradient-primary text-white">
                {thread.participantName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h3 className="font-medium text-sm">{thread.participantName}</h3>
                <PlatformIcon className="h-3 w-3 text-muted-foreground" />
                <Badge variant="outline" className="text-xs">
                  {thread.platform}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{thread.lastMessage}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2">
              {thread.unreadCount > 0 && (
                <Badge className="gradient-primary text-white text-xs">{thread.unreadCount}</Badge>
              )}
              <span className="text-xs text-muted-foreground flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {thread.timestamp}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-border/50"
          >
            <CardContent className="p-4 space-y-4">
              {/* Messages */}
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {thread.messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, x: message.sender === "user" ? 20 : -20, y: 10 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs px-3 py-2 rounded-lg ${
                        message.sender === "user" ? "gradient-primary text-white" : "glass border border-border/50"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs opacity-70">{message.timestamp}</span>
                        {message.isNew && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-2 h-2 rounded-full bg-accent"
                          />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick Replies */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Quick Replies</p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleQuickReply(reply)}
                      className={`px-3 py-1 text-xs rounded-full glass border border-border/50 hover:border-primary/50 transition-all ${
                        selectedQuickReply === reply ? "gradient-primary text-white" : "hover:bg-primary/10"
                      }`}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: "0 0 20px rgba(96, 165, 250, 0.3)",
                      }}
                      whileTap={{ scale: 0.95 }}
                      animate={
                        selectedQuickReply === reply
                          ? {
                              boxShadow: [
                                "0 0 0px rgba(96, 165, 250, 0)",
                                "0 0 20px rgba(96, 165, 250, 0.6)",
                                "0 0 0px rgba(96, 165, 250, 0)",
                              ],
                            }
                          : {}
                      }
                      transition={{ duration: 0.3 }}
                    >
                      {reply}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="flex items-center space-x-2">
                <div className="flex-1 relative">
                  <Input
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="glass border-0 focus:ring-2 focus:ring-primary/50 pr-20"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-primary/10">
                      <Smile className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-primary/10">
                      <Heart className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="gradient-primary text-white"
                  size="sm"
                >
                  <Send className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
