"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface TechCardProps {
  icon?: ReactNode
  title: string
  description: string
  className?: string
  glowColor?: "cyan" | "blue" | "purple" | "green"
  delay?: number
}

const glowClasses = {
  cyan: "hover:glow-cyan border-[oklch(0.7_0.18_180_/_0.3)]",
  blue: "hover:glow-blue border-[oklch(0.65_0.22_250_/_0.3)]",
  purple: "hover:glow-purple border-[oklch(0.65_0.2_300_/_0.3)]",
  green: "hover:glow-green border-[oklch(0.75_0.2_145_/_0.3)]",
}

export function TechCard({
  icon,
  title,
  description,
  className = "",
  glowColor = "cyan",
  delay = 0
}: TechCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
      className={`
        bg-card/50 backdrop-blur-sm border rounded-xl p-6
        transition-all duration-300
        ${glowClasses[glowColor]}
        ${className}
      `}
    >
      {icon && (
        <div className="text-primary mb-4 text-2xl">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}
