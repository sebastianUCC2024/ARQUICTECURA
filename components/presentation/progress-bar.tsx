"use client"

import { motion } from "framer-motion"

interface ProgressBarProps {
  value: number
  max?: number
  label: string
  color?: "cyan" | "blue" | "purple" | "green"
  showValue?: boolean
  className?: string
  delay?: number
}

const bgClasses = {
  cyan: "bg-[oklch(0.7_0.18_180)]",
  blue: "bg-primary",
  purple: "bg-[oklch(0.65_0.2_300)]",
  green: "bg-[oklch(0.75_0.2_145)]",
}

export function ProgressBar({
  value,
  max = 100,
  label,
  color = "cyan",
  showValue = true,
  className = "",
  delay = 0
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className={`${className}`}
    >
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm text-foreground">{label}</span>
        {showValue && (
          <span className="text-sm text-muted-foreground font-mono">{value}</span>
        )}
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
          className={`h-full rounded-full ${bgClasses[color]}`}
        />
      </div>
    </motion.div>
  )
}
