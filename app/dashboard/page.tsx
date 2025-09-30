"use client"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { TrendingUp, Users, Calendar, Heart, Eye, MessageCircle, Plus, ArrowUpRight, Clock, Target } from "lucide-react"

const stats = [
  {
    title: "Total Reach",
    value: "124.5K",
    change: "+12.5%",
    trend: "up",
    icon: Eye,
    description: "Across all platforms",
  },
  {
    title: "Engagement Rate",
    value: "8.2%",
    change: "+2.1%",
    trend: "up",
    icon: Heart,
    description: "Average this month",
  },
  {
    title: "Posts Scheduled",
    value: "47",
    change: "+8",
    trend: "up",
    icon: Calendar,
    description: "For next 7 days",
  },
  {
    title: "New Followers",
    value: "2.1K",
    change: "+18.2%",
    trend: "up",
    icon: Users,
    description: "This week",
  },
]

const recentPosts = [
  {
    title: "Summer Collection Launch",
    platform: "Instagram",
    engagement: "1.2K",
    time: "2 hours ago",
    status: "published",
  },
  {
    title: "Behind the Scenes Video",
    platform: "TikTok",
    engagement: "856",
    time: "5 hours ago",
    status: "published",
  },
  {
    title: "Product Review Blog",
    platform: "YouTube",
    engagement: "2.3K",
    time: "1 day ago",
    status: "scheduled",
  },
]

export default function DashboardPage() {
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
          {/* Welcome Section */}
          <div className="flex items-center justify-between">
            <div>
              <motion.h1
                className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                Welcome back, John!
              </motion.h1>
              <motion.p
                className="text-muted-foreground mt-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                Here's what's happening with your content today
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Button className="gradient-primary text-white">
                <Plus className="mr-2 h-4 w-4" />
                Create Content
              </Button>
            </motion.div>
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
                    <div className="p-2 rounded-lg gradient-primary">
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
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Content Overview */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Recent Posts */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <Card className="glass border-0">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Recent Posts
                    <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                      View All
                      <ArrowUpRight className="ml-1 h-3 w-3" />
                    </Button>
                  </CardTitle>
                  <CardDescription>Your latest content performance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentPosts.map((post, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg glass hover:bg-primary/5 transition-colors"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{post.title}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {post.platform}
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {post.time}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 text-sm font-medium">
                          <Heart className="w-3 h-3 text-red-500" />
                          <span>{post.engagement}</span>
                        </div>
                        <Badge variant={post.status === "published" ? "default" : "secondary"} className="text-xs mt-1">
                          {post.status}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <Card className="glass border-0">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Streamline your workflow</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { icon: Plus, label: "Create New Post", desc: "Start crafting your next content" },
                    { icon: Calendar, label: "Schedule Content", desc: "Plan your posting calendar" },
                    { icon: Target, label: "View Analytics", desc: "Check your performance metrics" },
                    { icon: MessageCircle, label: "Engage Audience", desc: "Respond to comments and messages" },
                  ].map((action, index) => (
                    <motion.button
                      key={index}
                      className="w-full p-3 rounded-lg glass hover:bg-primary/5 transition-colors text-left"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg gradient-primary">
                          <action.icon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">{action.label}</h4>
                          <p className="text-xs text-muted-foreground">{action.desc}</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
