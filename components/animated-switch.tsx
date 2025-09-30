"use client"

import { motion } from "framer-motion"
import { Switch } from "@/components/ui/switch"

interface AnimatedSwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label: string
  description?: string
  disabled?: boolean
}

export function AnimatedSwitch({ checked, onCheckedChange, label, description, disabled }: AnimatedSwitchProps) {
  return (
    <motion.div
      className="flex items-center justify-between p-3 rounded-lg glass hover:bg-primary/5 transition-colors"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex-1">
        <label className="text-sm font-medium cursor-pointer">{label}</label>
        {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
      </div>
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={checked ? { boxShadow: "0 0 20px rgba(96, 165, 250, 0.3)" } : {}}
        transition={{ duration: 0.2 }}
      >
        <Switch checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} />
      </motion.div>
    </motion.div>
  )
}
