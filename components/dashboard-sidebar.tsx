"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  FileText,
  BarChart3,
  Users,
  Settings,
  Calendar,
  Zap,
  TrendingUp,
  MessageSquare,
  Plus,
} from "lucide-react"

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", active: true },
  { icon: FileText, label: "Content", href: "/content", badge: "12" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Users, label: "Audience", href: "/audience", badge: "New" },
  { icon: MessageSquare, label: "Messages", href: "/messages", badge: "3" },
  { icon: Calendar, label: "Schedule", href: "/schedule" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export function DashboardSidebar() {
  return (
    <motion.aside
      className="fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 glass border-r border-border/50 backdrop-blur-xl"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex flex-col h-full p-4">
        <div className="space-y-2 flex-1">
          <div className="px-3 py-2">
            <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">Navigation</h2>
            <div className="space-y-1">
              {sidebarItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Button
                    variant={item.active ? "secondary" : "ghost"}
                    className={`w-full justify-start h-10 ${
                      item.active ? "gradient-primary text-white hover:opacity-90" : "hover:bg-primary/10"
                    }`}
                  >
                    <item.icon className="mr-3 h-4 w-4" />
                    {item.label}
                    {item.badge && (
                      <Badge variant={item.badge === "New" ? "default" : "secondary"} className="ml-auto text-xs">
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto space-y-4">
          <motion.div
            className="glass rounded-lg p-4 border border-primary/20"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="flex items-center space-x-2 mb-2">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Pro Features</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">Unlock advanced analytics and automation</p>
            <Button size="sm" className="w-full gradient-primary text-white">
              <Plus className="mr-2 h-3 w-3" />
              Upgrade Now
            </Button>
          </motion.div>

          <motion.div
            className="glass rounded-lg p-3 border border-accent/20"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">Growth</span>
              </div>
              <span className="text-sm font-bold text-accent">+24%</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">This month vs last month</p>
          </motion.div>
        </div>
      </div>
    </motion.aside>
  )
}
