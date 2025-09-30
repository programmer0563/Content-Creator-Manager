"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { PostComposer } from "@/components/post-composer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Plus,
  Search,
  Filter,
  Grid3X3,
  List,
  Calendar,
  Eye,
  Heart,
  MessageCircle,
  Share,
  MoreHorizontal,
  Instagram,
  Youtube,
  Twitter,
  Edit,
  Trash2,
} from "lucide-react"

const mockPosts = [
  {
    id: 1,
    title: "Summer Collection Launch",
    content: "Excited to share our new summer collection! ☀️ #fashion #summer",
    platform: "Instagram",
    status: "published",
    engagement: { views: 12500, likes: 1240, comments: 89, shares: 45 },
    publishedAt: "2 hours ago",
    image: "/summer-fashion-collection.png",
  },
  {
    id: 2,
    title: "Behind the Scenes Video",
    content: "Take a look behind the scenes of our latest photoshoot! 📸",
    platform: "TikTok",
    status: "published",
    engagement: { views: 8900, likes: 856, comments: 67, shares: 23 },
    publishedAt: "5 hours ago",
    image: "/behind-the-scenes-photoshoot.png",
  },
  {
    id: 3,
    title: "Product Review Blog",
    content: "Comprehensive review of the latest tech gadgets for creators",
    platform: "YouTube",
    status: "scheduled",
    engagement: { views: 0, likes: 0, comments: 0, shares: 0 },
    publishedAt: "Tomorrow at 3:00 PM",
    image: "/tech-gadgets-review.png",
  },
  {
    id: 4,
    title: "Motivational Monday",
    content: "Start your week with positive energy! 💪 #motivation #monday",
    platform: "Twitter",
    status: "published",
    engagement: { views: 5600, likes: 234, comments: 45, shares: 67 },
    publishedAt: "1 day ago",
    image: "/motivational-quote-monday.png",
  },
  {
    id: 5,
    title: "Tutorial: Content Creation",
    content: "5 tips for better content creation workflow",
    platform: "LinkedIn",
    status: "draft",
    engagement: { views: 0, likes: 0, comments: 0, shares: 0 },
    publishedAt: "Draft",
    image: "/content-creation-tutorial.png",
  },
  {
    id: 6,
    title: "Weekend Vibes",
    content: "Relaxing weekend with some creative inspiration ✨",
    platform: "Instagram",
    status: "published",
    engagement: { views: 9800, likes: 892, comments: 56, shares: 34 },
    publishedAt: "2 days ago",
    image: "/weekend-relaxation-creative.png",
  },
]

const platformIcons = {
  Instagram: Instagram,
  TikTok: MessageCircle,
  YouTube: Youtube,
  Twitter: Twitter,
  LinkedIn: Share,
}

export default function ContentPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showComposer, setShowComposer] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredPosts = mockPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === "all" || post.status === filterStatus
    return matchesSearch && matchesFilter
  })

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
                Content Management
              </h1>
              <p className="text-muted-foreground mt-1">Create, schedule, and manage your content</p>
            </div>
            <Button onClick={() => setShowComposer(!showComposer)} className="gradient-primary text-white">
              <Plus className="mr-2 h-4 w-4" />
              Create Content
            </Button>
          </div>

          {/* Post Composer */}
          {showComposer && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <PostComposer />
            </motion.div>
          )}

          {/* Filters and Search */}
          <Card className="glass border-0">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search content..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 glass border-0 focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-40 glass border-0 focus:ring-2 focus:ring-primary/50">
                      <Filter className="mr-2 h-4 w-4" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass border-0">
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={viewMode === "grid" ? "gradient-primary text-white" : "glass"}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={viewMode === "list" ? "gradient-primary text-white" : "glass"}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Content Grid */}
          <div className={`grid gap-6 ${viewMode === "grid" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
            {filteredPosts.map((post, index) => {
              const PlatformIcon = platformIcons[post.platform as keyof typeof platformIcons]
              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    rotateX: 5,
                    rotateY: 5,
                  }}
                  className="group"
                >
                  <Card className="glass border-0 overflow-hidden hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:border-primary/30 hover:bg-gradient-to-br hover:from-primary/5 hover:to-accent/5">
                    {viewMode === "grid" && (
                      <div className="aspect-video relative overflow-hidden">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button size="sm" variant="secondary" className="glass">
                            <MoreHorizontal className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    )}
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {post.title}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{post.content}</p>
                        </div>
                        <div className="flex items-center space-x-2 ml-3">
                          <PlatformIcon className="h-4 w-4 text-muted-foreground" />
                          <Badge
                            variant={
                              post.status === "published"
                                ? "default"
                                : post.status === "scheduled"
                                  ? "secondary"
                                  : "outline"
                            }
                            className="text-xs"
                          >
                            {post.status}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {post.publishedAt}
                        </span>
                      </div>

                      {post.status === "published" && (
                        <div className="grid grid-cols-4 gap-2 mb-4">
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-1">
                              <Eye className="h-3 w-3 text-blue-500" />
                              <span className="text-xs font-medium">{post.engagement.views.toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-1">
                              <Heart className="h-3 w-3 text-red-500" />
                              <span className="text-xs font-medium">{post.engagement.likes.toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-1">
                              <MessageCircle className="h-3 w-3 text-green-500" />
                              <span className="text-xs font-medium">{post.engagement.comments}</span>
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-1">
                              <Share className="h-3 w-3 text-purple-500" />
                              <span className="text-xs font-medium">{post.engagement.shares}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="flex-1 glass hover:bg-primary/10 bg-transparent">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="glass hover:bg-destructive/10 hover:text-destructive bg-transparent"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {filteredPosts.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full glass flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No content found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
