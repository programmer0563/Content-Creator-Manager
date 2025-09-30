"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { MessageThread } from "@/components/message-thread"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, MessageCircle, TrendingUp, Clock, CheckCircle, AlertCircle, Zap, Star } from "lucide-react"

const mockThreads = [
  {
    id: "1",
    title: "Summer Collection Feedback",
    platform: "Instagram",
    lastMessage: "I absolutely love the new summer collection! When will it be available?",
    timestamp: "2 min ago",
    unreadCount: 2,
    participantName: "Sarah Johnson",
    participantAvatar: "/user-avatar-sarah.png",
    messages: [
      {
        id: "1",
        content: "I absolutely love the new summer collection! When will it be available?",
        sender: "audience" as const,
        timestamp: "2 min ago",
        platform: "Instagram",
        senderName: "Sarah Johnson",
        isNew: true,
      },
      {
        id: "2",
        content: "Thank you so much! It will be available next week. I'll post updates soon!",
        sender: "user" as const,
        timestamp: "1 min ago",
        platform: "Instagram",
        senderName: "You",
      },
    ],
  },
  {
    id: "2",
    title: "Tutorial Request",
    platform: "YouTube",
    lastMessage: "Could you make a tutorial on content planning?",
    timestamp: "15 min ago",
    unreadCount: 1,
    participantName: "Mike Chen",
    participantAvatar: "/user-avatar-mike.png",
    messages: [
      {
        id: "3",
        content: "Could you make a tutorial on content planning?",
        sender: "audience" as const,
        timestamp: "15 min ago",
        platform: "YouTube",
        senderName: "Mike Chen",
        isNew: true,
      },
    ],
  },
  {
    id: "3",
    title: "Collaboration Inquiry",
    platform: "Twitter",
    lastMessage: "Hi! I'd love to collaborate on a project. Are you interested?",
    timestamp: "1 hour ago",
    unreadCount: 0,
    participantName: "Emma Davis",
    participantAvatar: "/user-avatar-emma.png",
    messages: [
      {
        id: "4",
        content: "Hi! I'd love to collaborate on a project. Are you interested?",
        sender: "audience" as const,
        timestamp: "1 hour ago",
        platform: "Twitter",
        senderName: "Emma Davis",
      },
      {
        id: "5",
        content: "That sounds interesting! Can you tell me more about the project?",
        sender: "user" as const,
        timestamp: "45 min ago",
        platform: "Twitter",
        senderName: "You",
      },
    ],
  },
  {
    id: "4",
    title: "Product Question",
    platform: "Instagram",
    lastMessage: "What camera do you use for your videos?",
    timestamp: "2 hours ago",
    unreadCount: 1,
    participantName: "Alex Rodriguez",
    participantAvatar: "/user-avatar-alex.png",
    messages: [
      {
        id: "6",
        content: "What camera do you use for your videos?",
        sender: "audience" as const,
        timestamp: "2 hours ago",
        platform: "Instagram",
        senderName: "Alex Rodriguez",
        isNew: true,
      },
    ],
  },
]

const audienceStats = [
  {
    title: "Total Messages",
    value: "247",
    change: "+12",
    trend: "up",
    icon: MessageCircle,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Response Rate",
    value: "94%",
    change: "+5%",
    trend: "up",
    icon: CheckCircle,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Avg Response Time",
    value: "2.3h",
    change: "-0.5h",
    trend: "up",
    icon: Clock,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Satisfaction Score",
    value: "4.8",
    change: "+0.2",
    trend: "up",
    icon: Star,
    color: "from-purple-500 to-pink-500",
  },
]

export default function AudiencePage() {
  const [expandedThreads, setExpandedThreads] = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery] = useState("")
  const [filterPlatform, setFilterPlatform] = useState("all")

  const toggleThread = (threadId: string) => {
    const newExpanded = new Set(expandedThreads)
    if (newExpanded.has(threadId)) {
      newExpanded.delete(threadId)
    } else {
      newExpanded.add(threadId)
    }
    setExpandedThreads(newExpanded)
  }

  const filteredThreads = mockThreads.filter((thread) => {
    const matchesSearch =
      thread.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesPlatform = filterPlatform === "all" || thread.platform === filterPlatform
    return matchesSearch && matchesPlatform
  })

  const totalUnread = mockThreads.reduce((sum, thread) => sum + thread.unreadCount, 0)

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <DashboardSidebar />

      <main className="ml-64 p-6">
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
                Audience Interaction
              </h1>
              <p className="text-muted-foreground mt-1">
                Engage with your community across all platforms
                {totalUnread > 0 && <Badge className="ml-2 gradient-primary text-white">{totalUnread} unread</Badge>}
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="glass bg-transparent">
                <Zap className="h-4 w-4 mr-2" />
                Auto-Reply Settings
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {audienceStats.map((stat, index) => (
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
                        className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                      >
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {stat.change}
                      </Badge>
                      <p className="text-xs text-muted-foreground">vs last week</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <Card className="glass border-0">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search conversations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 glass border-0 focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <Select value={filterPlatform} onValueChange={setFilterPlatform}>
                    <SelectTrigger className="w-40 glass border-0 focus:ring-2 focus:ring-primary/50">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass border-0">
                      <SelectItem value="all">All Platforms</SelectItem>
                      <SelectItem value="Instagram">Instagram</SelectItem>
                      <SelectItem value="YouTube">YouTube</SelectItem>
                      <SelectItem value="Twitter">Twitter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="glass bg-transparent">
                    Mark All Read
                  </Button>
                  <Button variant="outline" size="sm" className="glass bg-transparent">
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Priority Only
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Message Threads */}
          <div className="space-y-4">
            {filteredThreads.map((thread, index) => (
              <motion.div
                key={thread.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <MessageThread
                  thread={thread}
                  isExpanded={expandedThreads.has(thread.id)}
                  onToggle={() => toggleThread(thread.id)}
                />
              </motion.div>
            ))}
          </div>

          {filteredThreads.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full glass flex items-center justify-center">
                <MessageCircle className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No conversations found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
