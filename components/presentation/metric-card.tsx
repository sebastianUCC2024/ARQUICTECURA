"use client"

import { motion } from "framer-motion"

interface MetricCardProps {
  label: string
  value: string | number
  unit?: string
  trend?: "up" | "down" | "neutral"
  color?: "cyan" | "blue" | "purple" | "green"
  delay?: number
}

const colorClasses = {
  cyan: "text-[oklch(0.7_0.18_180)]",
  blue: "text-primary",
  purple: "text-[oklch(0.65_0.2_300)]",
  green: "text-[oklch(0.75_0.2_145)]",
}

export function MetricCard({
  label,
  value,
  unit = "",
  trend,
  color = "cyan",
  delay = 0
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-lg p-4 text-center"
    >
      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</p>
      <p className={`text-2xl md:text-3xl font-bold ${colorClasses[color]}`}>
        {value}
        {unit && <span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>}
      </p>
      {trend && (
        <div className={`text-xs mt-1 ${trend === "up" ? "text-[oklch(0.75_0.2_145)]" : trend === "down" ? "text-destructive" : "text-muted-foreground"}`}>
          {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} 
        </div>
      )}
    </motion.div>
  )
}
