"use client"

import type React from "react"
import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Upload,
  ImageIcon,
  Video,
  Send,
  X,
  Instagram,
  Youtube,
  Twitter,
  Linkedin,
  Hash,
  AtSign,
  Clock,
  Sparkles,
} from "lucide-react"

const platforms = [
  { id: "instagram", name: "Instagram", icon: Instagram, color: "from-pink-500 to-purple-600" },
  { id: "youtube", name: "YouTube", icon: Youtube, color: "from-red-500 to-red-600" },
  { id: "twitter", name: "Twitter", icon: Twitter, color: "from-blue-400 to-blue-600" },
  { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "from-blue-600 to-blue-800" },
]

export function PostComposer() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["instagram"])
  const [postContent, setPostContent] = useState("")
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const [scheduleDate, setScheduleDate] = useState("")
  const [hashtags, setHashtags] = useState("")

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    setUploadedFiles((prev) => [...prev, ...files])
  }, [])

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId) ? prev.filter((id) => id !== platformId) : [...prev, platformId],
    )
  }

  return (
    <Card className="glass border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <div className="p-2 rounded-lg gradient-primary">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span>Create New Post</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Platform Selection */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Select Platforms</Label>
          <div className="flex flex-wrap gap-2">
            {platforms.map((platform) => (
              <motion.button
                key={platform.id}
                onClick={() => togglePlatform(platform.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-all ${
                  selectedPlatforms.includes(platform.id)
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border hover:border-primary/50 hover:bg-primary/5"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <platform.icon className="h-4 w-4" />
                <span className="text-sm">{platform.name}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Content Composer */}
        <div className="space-y-3">
          <Label htmlFor="content" className="text-sm font-medium">
            Post Content
          </Label>
          <Textarea
            id="content"
            placeholder="What's on your mind? Share your story..."
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            className="min-h-32 glass border-0 focus:ring-2 focus:ring-primary/50 resize-none"
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{postContent.length}/2200 characters</span>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-1 hover:text-primary transition-colors">
                <Hash className="h-3 w-3" />
                <span>Add hashtags</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-primary transition-colors">
                <AtSign className="h-3 w-3" />
                <span>Mention</span>
              </button>
            </div>
          </div>
        </div>

        {/* Media Upload */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Media</Label>
          <motion.div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
              isDragOver
                ? "border-primary bg-primary/5 scale-105"
                : "border-border hover:border-primary/50 hover:bg-primary/5"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            whileHover={{ scale: 1.02 }}
          >
            <Upload className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
            <p className="text-sm font-medium mb-2">Drag & drop your media here</p>
            <p className="text-xs text-muted-foreground mb-4">or click to browse files</p>
            <div className="flex justify-center space-x-2">
              <Button variant="outline" size="sm" className="glass bg-transparent">
                <ImageIcon className="h-4 w-4 mr-2" />
                Images
              </Button>
              <Button variant="outline" size="sm" className="glass bg-transparent">
                <Video className="h-4 w-4 mr-2" />
                Videos
              </Button>
            </div>
          </motion.div>

          {/* Uploaded Files */}
          <AnimatePresence>
            {uploadedFiles.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {uploadedFiles.map((file, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative group"
                  >
                    <div className="aspect-square rounded-lg glass border border-border/50 flex items-center justify-center">
                      {file.type.startsWith("image/") ? (
                        <ImageIcon className="h-8 w-8 text-muted-foreground" />
                      ) : (
                        <Video className="h-8 w-8 text-muted-foreground" />
                      )}
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    <p className="text-xs text-muted-foreground mt-1 truncate">{file.name}</p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Hashtags */}
        <div className="space-y-3">
          <Label htmlFor="hashtags" className="text-sm font-medium">
            Hashtags
          </Label>
          <Input
            id="hashtags"
            placeholder="#contentcreator #socialmedia #inspiration"
            value={hashtags}
            onChange={(e) => setHashtags(e.target.value)}
            className="glass border-0 focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Scheduling */}
        <Tabs defaultValue="now" className="w-full">
          <TabsList className="grid w-full grid-cols-2 glass">
            <TabsTrigger value="now">Post Now</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
          </TabsList>
          <TabsContent value="schedule" className="space-y-3 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-sm font-medium">
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="glass border-0 focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time" className="text-sm font-medium">
                  Time
                </Label>
                <Select>
                  <SelectTrigger className="glass border-0 focus:ring-2 focus:ring-primary/50">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent className="glass border-0">
                    <SelectItem value="09:00">9:00 AM</SelectItem>
                    <SelectItem value="12:00">12:00 PM</SelectItem>
                    <SelectItem value="15:00">3:00 PM</SelectItem>
                    <SelectItem value="18:00">6:00 PM</SelectItem>
                    <SelectItem value="21:00">9:00 PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-border/50">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Best time to post: 6:00 PM</span>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" className="glass bg-transparent">
              Save Draft
            </Button>
            <Button className="gradient-primary text-white">
              <Send className="h-4 w-4 mr-2" />
              Publish
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
