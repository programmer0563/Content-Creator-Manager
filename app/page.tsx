"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Sparkles,
  BarChart3,
  Users,
  Calendar,
  Zap,
  Instagram,
  Youtube,
  TrendingUp,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function LandingPage() {
  const { isAuthenticated, user, hasConnectedAccounts } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated && user) {
      if (!user.hasCompletedOnboarding) {
        router.push("/onboarding")
      } else if (!hasConnectedAccounts) {
        router.push("/connect-accounts")
      } else {
        router.push("/dashboard")
      }
    }
  }, [isAuthenticated, user, hasConnectedAccounts, router])

  if (isAuthenticated) {
    return null
  }

  const features = [
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Get detailed insights from your YouTube and Instagram accounts with real-time data tracking.",
    },
    {
      icon: Users,
      title: "Audience Management",
      description: "Manage all your audience interactions from multiple platforms in one unified inbox.",
    },
    {
      icon: Calendar,
      title: "Content Scheduling",
      description: "Plan and schedule your content across platforms with our intelligent scheduling system.",
    },
    {
      icon: Zap,
      title: "AI-Powered Insights",
      description: "Get AI-generated recommendations to optimize your content strategy and engagement.",
    },
  ]

  const stats = [
    { number: "10K+", label: "Active Creators" },
    { number: "50M+", label: "Posts Managed" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 blur-3xl animate-pulse delay-500" />
      </div>

      <header className="relative z-10 w-full border-b border-border/50 glass backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between px-6 max-w-7xl mx-auto">
          <motion.div
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Content Creator Manager
            </h1>
          </motion.div>

          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ThemeToggle />
            <Link href="/auth">
              <Button variant="ghost" className="glass hover:bg-primary/10">
                Log In
              </Button>
            </Link>
            <Link href="/auth">
              <Button className="gradient-primary text-white hover:opacity-90">Get Started</Button>
            </Link>
          </motion.div>
        </div>
      </header>

      <div className="relative z-10">
        <section className="px-6 py-20 max-w-7xl mx-auto">
          <div className="text-center space-y-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <Badge className="mb-4 glass border-primary/20 text-primary">
                <Sparkles className="w-3 h-3 mr-1" />
                Connect Your Accounts to Get Started
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent text-balance">
                Manage Your Content Creation Like a Pro
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
                Connect your YouTube and Instagram accounts to unlock powerful analytics, audience insights, and content
                management tools designed for modern creators.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Link href="/auth">
                <Button size="lg" className="gradient-primary text-white hover:opacity-90 group">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>No credit card required</span>
              </div>
            </motion.div>

            <motion.div
              className="flex justify-center items-center space-x-8 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="flex items-center space-x-2 text-muted-foreground">
                <span className="text-sm">Connect with:</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 glass px-3 py-2 rounded-lg">
                  <Youtube className="h-5 w-5 text-red-500" />
                  <span className="text-sm font-medium">YouTube</span>
                </div>
                <div className="flex items-center space-x-2 glass px-3 py-2 rounded-lg">
                  <Instagram className="h-5 w-5 text-pink-500" />
                  <span className="text-sm font-medium">Instagram</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-6 py-16 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="px-6 py-20 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Everything You Need to Succeed
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Powerful tools designed specifically for content creators who want to grow their audience and optimize
                their workflow.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="glass border-0 hover:bg-primary/5 transition-all duration-300 group h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="px-6 py-20 max-w-4xl mx-auto">
          <motion.div
            className="text-center glass rounded-2xl p-12 border-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <TrendingUp className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Ready to Transform Your Content Strategy?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of creators who are already using our platform to grow their audience, optimize their
              content, and maximize their impact across social media platforms.
            </p>
            <Link href="/auth">
              <Button size="lg" className="gradient-primary text-white hover:opacity-90 group">
                Get Started Now
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground mt-4">Connect your first account in under 2 minutes</p>
          </motion.div>
        </section>
      </div>
    </div>
  )
}
