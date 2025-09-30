"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { SettingsSection } from "@/components/settings-section"
import { AnimatedSwitch } from "@/components/animated-switch"
import { PlatformConnection } from "@/components/platform-connection"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  User,
  Link,
  Bell,
  Shield,
  Palette,
  CreditCard,
  Download,
  Upload,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  Save,
  Crown,
} from "lucide-react"
import { useTheme } from "next-themes"

const platforms = [
  {
    id: "instagram",
    name: "Instagram",
    icon: <Instagram className="h-5 w-5 text-white" />,
    color: "from-pink-500 to-purple-600",
    connected: true,
    username: "johncreator",
    followers: "12.5K",
    avatar: "/user-avatar-john.png",
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: <Youtube className="h-5 w-5 text-white" />,
    color: "from-red-500 to-red-600",
    connected: true,
    username: "JohnCreatorTV",
    followers: "8.2K",
    avatar: "/user-avatar-john.png",
  },
  {
    id: "twitter",
    name: "Twitter",
    icon: <Twitter className="h-5 w-5 text-white" />,
    color: "from-blue-400 to-blue-600",
    connected: false,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: <Linkedin className="h-5 w-5 text-white" />,
    color: "from-blue-600 to-blue-800",
    connected: false,
  },
]

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [connectedPlatforms, setConnectedPlatforms] = useState(platforms)
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    weeklyReports: true,
    newFollowers: true,
    comments: true,
    mentions: true,
    contentReminders: false,
  })
  const [privacy, setPrivacy] = useState({
    profileVisibility: true,
    analyticsSharing: false,
    dataCollection: true,
    thirdPartyIntegrations: true,
  })

  const handlePlatformConnect = (platformId: string) => {
    setConnectedPlatforms((prev) =>
      prev.map((platform) =>
        platform.id === platformId
          ? { ...platform, connected: true, username: "johncreator", followers: "1.2K" }
          : platform,
      ),
    )
  }

  const handlePlatformDisconnect = (platformId: string) => {
    setConnectedPlatforms((prev) =>
      prev.map((platform) =>
        platform.id === platformId
          ? { ...platform, connected: false, username: undefined, followers: undefined }
          : platform,
      ),
    )
  }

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
                Settings
              </h1>
              <p className="text-muted-foreground mt-1">Manage your account and application preferences</p>
            </div>
            <Button className="gradient-primary text-white">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Profile Settings */}
            <SettingsSection
              title="Profile Settings"
              description="Manage your personal information and profile"
              icon={<User className="h-5 w-5 text-white" />}
              delay={0.1}
            >
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="/user-avatar-john.png" />
                  <AvatarFallback className="gradient-primary text-white text-xl">JC</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Button variant="outline" size="sm" className="glass bg-transparent mr-2">
                    <Upload className="h-3 w-3 mr-1" />
                    Upload
                  </Button>
                  <Button variant="outline" size="sm" className="glass bg-transparent">
                    Remove
                  </Button>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      defaultValue="John"
                      className="glass border-0 focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      defaultValue="Creator"
                      className="glass border-0 focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="john@creator.com"
                    className="glass border-0 focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about yourself..."
                    defaultValue="Content creator passionate about sharing knowledge and inspiring others."
                    className="glass border-0 focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
            </SettingsSection>

            {/* Theme Settings */}
            <SettingsSection
              title="Appearance"
              description="Customize the look and feel of your dashboard"
              icon={<Palette className="h-5 w-5 text-white" />}
              delay={0.2}
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Theme</Label>
                  <Select value={theme} onValueChange={setTheme}>
                    <SelectTrigger className="glass border-0 focus:ring-2 focus:ring-primary/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass border-0">
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <AnimatedSwitch
                  checked={theme === "dark"}
                  onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                  label="Dark Mode"
                  description="Toggle between light and dark themes"
                />

                <div className="p-4 rounded-lg glass">
                  <h4 className="font-medium mb-3">Color Accent</h4>
                  <div className="flex space-x-2">
                    {[
                      "from-blue-500 to-cyan-500",
                      "from-purple-500 to-pink-500",
                      "from-green-500 to-emerald-500",
                      "from-orange-500 to-red-500",
                    ].map((gradient, index) => (
                      <motion.button
                        key={index}
                        className={`w-8 h-8 rounded-full bg-gradient-to-r ${gradient}`}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </SettingsSection>

            {/* Connected Accounts */}
            <SettingsSection
              title="Connected Accounts"
              description="Manage your social media platform connections"
              icon={<Link className="h-5 w-5 text-white" />}
              delay={0.3}
            >
              <div className="space-y-4">
                {connectedPlatforms.map((platform) => (
                  <PlatformConnection
                    key={platform.id}
                    platform={platform}
                    onConnect={handlePlatformConnect}
                    onDisconnect={handlePlatformDisconnect}
                  />
                ))}
              </div>
            </SettingsSection>

            {/* Notifications */}
            <SettingsSection
              title="Notifications"
              description="Control how and when you receive notifications"
              icon={<Bell className="h-5 w-5 text-white" />}
              delay={0.4}
            >
              <div className="space-y-2">
                <AnimatedSwitch
                  checked={notifications.emailNotifications}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, emailNotifications: checked }))}
                  label="Email Notifications"
                  description="Receive updates via email"
                />
                <AnimatedSwitch
                  checked={notifications.pushNotifications}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, pushNotifications: checked }))}
                  label="Push Notifications"
                  description="Get real-time browser notifications"
                />
                <AnimatedSwitch
                  checked={notifications.weeklyReports}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, weeklyReports: checked }))}
                  label="Weekly Reports"
                  description="Receive weekly analytics summaries"
                />
                <AnimatedSwitch
                  checked={notifications.newFollowers}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, newFollowers: checked }))}
                  label="New Followers"
                  description="Get notified about new followers"
                />
                <AnimatedSwitch
                  checked={notifications.comments}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, comments: checked }))}
                  label="Comments & Replies"
                  description="Notifications for new comments"
                />
                <AnimatedSwitch
                  checked={notifications.mentions}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, mentions: checked }))}
                  label="Mentions"
                  description="When someone mentions you"
                />
                <AnimatedSwitch
                  checked={notifications.contentReminders}
                  onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, contentReminders: checked }))}
                  label="Content Reminders"
                  description="Reminders to post content"
                />
              </div>
            </SettingsSection>

            {/* Privacy & Security */}
            <SettingsSection
              title="Privacy & Security"
              description="Control your privacy settings and account security"
              icon={<Shield className="h-5 w-5 text-white" />}
              delay={0.5}
            >
              <div className="space-y-2">
                <AnimatedSwitch
                  checked={privacy.profileVisibility}
                  onCheckedChange={(checked) => setPrivacy((prev) => ({ ...prev, profileVisibility: checked }))}
                  label="Public Profile"
                  description="Make your profile visible to others"
                />
                <AnimatedSwitch
                  checked={privacy.analyticsSharing}
                  onCheckedChange={(checked) => setPrivacy((prev) => ({ ...prev, analyticsSharing: checked }))}
                  label="Analytics Sharing"
                  description="Share anonymous usage data"
                />
                <AnimatedSwitch
                  checked={privacy.dataCollection}
                  onCheckedChange={(checked) => setPrivacy((prev) => ({ ...prev, dataCollection: checked }))}
                  label="Data Collection"
                  description="Allow data collection for improvements"
                />
                <AnimatedSwitch
                  checked={privacy.thirdPartyIntegrations}
                  onCheckedChange={(checked) => setPrivacy((prev) => ({ ...prev, thirdPartyIntegrations: checked }))}
                  label="Third-party Integrations"
                  description="Enable integrations with external services"
                />
              </div>

              <div className="pt-4 border-t border-border/50">
                <Button variant="outline" className="glass bg-transparent mr-2">
                  Change Password
                </Button>
                <Button variant="outline" className="glass bg-transparent">
                  Two-Factor Auth
                </Button>
              </div>
            </SettingsSection>

            {/* Subscription */}
            <SettingsSection
              title="Subscription & Billing"
              description="Manage your subscription and payment methods"
              icon={<CreditCard className="h-5 w-5 text-white" />}
              delay={0.6}
            >
              <div className="space-y-4">
                <div className="p-4 rounded-lg glass border border-primary/20">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <Crown className="h-5 w-5 text-primary" />
                      <span className="font-medium">Pro Plan</span>
                    </div>
                    <Badge className="gradient-primary text-white">Active</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Advanced analytics, unlimited content scheduling, and priority support
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">$29/month</span>
                    <div className="space-x-2">
                      <Button variant="outline" size="sm" className="glass bg-transparent">
                        Change Plan
                      </Button>
                      <Button variant="outline" size="sm" className="glass bg-transparent">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full glass bg-transparent">
                    <Download className="h-4 w-4 mr-2" />
                    Download Invoice
                  </Button>
                  <Button variant="outline" className="w-full glass bg-transparent">
                    Update Payment Method
                  </Button>
                </div>
              </div>
            </SettingsSection>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
