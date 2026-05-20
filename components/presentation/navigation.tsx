"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

const sections = [
  { id: "hero", label: "Inicio" },
  { id: "objetivos", label: "Objetivos" },
  { id: "arquitectura", label: "Arquitectura" },
  { id: "dispositivos", label: "Dispositivos" },
  { id: "resultados", label: "Resultados" },
  { id: "comparativa", label: "Comparativa" },
  { id: "jmeter", label: "JMeter" },
  { id: "web-workers", label: "Web Workers" },
  { id: "monitoreo", label: "Monitoreo" },
  { id: "conclusiones", label: "Conclusiones" },
]

export function Navigation() {
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      className="fixed right-3 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col gap-2 bg-background/80 backdrop-blur-sm py-3 px-2 rounded-full border border-border/30"
    >
      {sections.map(({ id, label }) => (
        <button
          key={id}
          onClick={() => scrollToSection(id)}
          className="group relative flex items-center justify-center"
          title={label}
        >
          <span
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              activeSection === id
                ? "bg-primary scale-125"
                : "bg-muted-foreground/50 group-hover:bg-primary/70 group-hover:scale-110"
            }`}
          />
        </button>
      ))}
    </motion.nav>
  )
}
