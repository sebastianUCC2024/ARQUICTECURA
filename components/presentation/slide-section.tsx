"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface SlideSectionProps {
  id: string
  children: ReactNode
  className?: string
}

export function SlideSection({ id, children, className = "" }: SlideSectionProps) {
  return (
    <section
      id={id}
      className={`min-h-screen w-full flex flex-col justify-center items-center px-6 py-20 relative z-10 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-6xl"
      >
        {children}
      </motion.div>
    </section>
  )
}
