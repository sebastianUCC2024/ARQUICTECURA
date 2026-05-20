"use client"

import { motion } from "framer-motion"
import { 
  Cpu, 
  Monitor, 
  Smartphone, 
  Activity, 
  Layers, 
  Gauge, 
  GitBranch,
  Zap,
  Database,
  LineChart,
  Target,
  Users,
  Server,
  BarChart3
} from "lucide-react"
import { SlideSection } from "./slide-section"
import { TechCard } from "./tech-card"
import { DataTable } from "./data-table"
import { Navigation } from "./navigation"
import { MetricCard } from "./metric-card"
import { Timeline } from "./timeline"
import { ProgressBar } from "./progress-bar"
import { ParticleBackground } from "./particle-background"

export function Presentation() {
  return (
    <div className="relative bg-background min-h-screen overflow-x-hidden">
      <ParticleBackground />
      <Navigation />
      
      {/* Hero Section */}
      <SlideSection id="hero" className="bg-gradient-radial">
        <div className="text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest uppercase bg-primary/10 text-primary rounded-full border border-primary/20">
              Trabajo Final • Arquitectura Computacional
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance"
          >
            <span className="text-gradient-cyan">Laboratorio</span> de{" "}
            <span className="text-gradient-purple">Verificación</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty"
          >
            Análisis experimental del rendimiento de entornos 3D interactivos con 
            Three.js, evaluando arquitecturas RISC vs CISC, paralelismo con Web Workers 
            y monitoreo en tiempo real.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-12"
          >
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              Tatiana Torres, Juan Patiño, Gabriel Narvaez, Andres Chacua
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {["React", "Three.js", "WebGL", "Prometheus", "Grafana", "JMeter"].map((tech, i) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-mono bg-card/50 border border-border/50 rounded-full text-foreground/80"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-16"
          >
            <div className="w-6 h-10 border-2 border-primary/30 rounded-full mx-auto flex justify-center pt-2">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-primary rounded-full"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Scroll para continuar</p>
          </motion.div>
        </div>
      </SlideSection>

      {/* Objetivos Section */}
      <SlideSection id="objetivos" className="bg-grid">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-primary/10 text-primary rounded-full mb-4"
          >
            Sección 02
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-cyan mb-4">Objetivos</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Metas del laboratorio de verificación experimental
          </p>
        </div>

        <div className="bg-card/30 backdrop-blur border border-border/50 rounded-2xl p-8 mb-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Objetivo General</h3>
              <p className="text-muted-foreground leading-relaxed">
                Analizar el impacto de las arquitecturas de procesadores, el uso de los distintos tipos 
                de memoria, el paralelismo y las herramientas de monitoreo sobre el rendimiento de 
                aplicaciones interactivas 3D.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: <Cpu className="w-5 h-5" />, text: "Comparar arquitecturas RISC (móviles) y CISC (PCs)", color: "cyan" as const },
            { icon: <Database className="w-5 h-5" />, text: "Evaluar tipos de memoria: registros, caché, RAM, secundaria", color: "blue" as const },
            { icon: <Activity className="w-5 h-5" />, text: "Analizar Garbage Collection en alta carga de objetos", color: "purple" as const },
            { icon: <Zap className="w-5 h-5" />, text: "Evaluar computación paralela con Web Workers", color: "green" as const },
            { icon: <Server className="w-5 h-5" />, text: "Realizar pruebas de carga con Apache JMeter", color: "cyan" as const },
            { icon: <LineChart className="w-5 h-5" />, text: "Monitorear con Prometheus y Grafana en tiempo real", color: "blue" as const },
          ].map((obj, i) => (
            <TechCard
              key={i}
              icon={obj.icon}
              title={`Objetivo ${i + 1}`}
              description={obj.text}
              glowColor={obj.color}
              delay={i * 0.1}
            />
          ))}
        </div>
      </SlideSection>

      {/* Arquitectura Section */}
      <SlideSection id="arquitectura">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-accent/10 text-accent rounded-full mb-4"
          >
            Sección 03
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-purple mb-4">Arquitectura del Sistema</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Stack tecnológico y flujo de datos del laboratorio
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            { icon: <Monitor className="w-6 h-6" />, title: "Aplicativo Frontend", tech: "React + Three.js (Vite)", desc: "Entorno 3D interactivo, material principal de estudio", color: "cyan" as const },
            { icon: <GitBranch className="w-6 h-6" />, title: "Web Workers", tech: "JavaScript Workers API", desc: "Paralelismo: cómputo de posiciones en hilos secundarios", color: "blue" as const },
            { icon: <Server className="w-6 h-6" />, title: "Node Exporter", tech: "Prometheus Node Exporter", desc: "Métricas de CPU, RAM, disco y red del SO (puerto 9100)", color: "purple" as const },
            { icon: <Database className="w-6 h-6" />, title: "Prometheus", tech: "Prometheus v2.x", desc: "Recolección de series temporales mediante scraping", color: "green" as const },
            { icon: <BarChart3 className="w-6 h-6" />, title: "Grafana", tech: "Grafana OSS v10+", desc: "Dashboards interactivos y consultas PromQL", color: "cyan" as const },
            { icon: <Gauge className="w-6 h-6" />, title: "Apache JMeter", tech: "JMeter 5.x", desc: "Pruebas de carga HTTP (20, 40, 60 usuarios)", color: "blue" as const },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card/40 backdrop-blur border border-border/50 rounded-xl p-6 hover:glow-blue transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-xs font-mono text-primary">{item.tech}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Flujo de datos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-card/20 border border-border/30 rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-lg font-semibold text-foreground mb-6 text-center">Flujo de Datos</h3>
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
            {[
              "React/Three.js",
              "→",
              "WebGL Render",
              "→",
              "Web Workers",
              "→",
              "Node Exporter",
              "→",
              "Prometheus",
              "→",
              "Grafana"
            ].map((item, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={item === "→" ? "text-primary" : "px-3 py-1.5 bg-secondary/50 rounded-lg font-mono text-foreground/80"}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </SlideSection>

      {/* Dispositivos Section */}
      <SlideSection id="dispositivos" className="bg-grid">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-primary/10 text-primary rounded-full mb-4"
          >
            Sección 04
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-cyan mb-4">Dispositivos de Prueba</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            6 dispositivos con diferentes arquitecturas CISC y RISC
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* PCs */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Monitor className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Computadores (CISC)</h3>
            </div>
            <div className="space-y-4">
              {[
                { id: "PC 1", name: "Lenovo Slim 5i", cpu: "Intel Core Ultra 7 155H", ram: "16 GB", os: "Windows 11 Home" },
                { id: "PC 2", name: "Acer Nitro 5", cpu: "Intel Core i5-12450H", ram: "8 GB", os: "Windows 11 Pro" },
                { id: "PC 3", name: "HP EF-200", cpu: "AMD Ryzen 5 5500U", ram: "16 GB", os: "Fedora Nobara" },
              ].map((pc, i) => (
                <motion.div
                  key={pc.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card/40 backdrop-blur border border-border/50 rounded-xl p-4"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono px-2 py-0.5 bg-primary/10 text-primary rounded">{pc.id}</span>
                    <span className="text-xs text-muted-foreground">{pc.os}</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{pc.name}</h4>
                  <p className="text-sm text-muted-foreground">{pc.cpu}</p>
                  <p className="text-sm text-accent">{pc.ram} RAM</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Móviles */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="w-5 h-5 text-accent" />
              <h3 className="text-lg font-semibold text-foreground">Móviles (RISC)</h3>
            </div>
            <div className="space-y-4">
              {[
                { id: "Móvil 1", name: "iPhone 17 Pro", cpu: "Chip A19 Pro", ram: "12 GB", os: "iOS 26" },
                { id: "Móvil 2", name: "Xiaomi Redmi Note 10 Pro", cpu: "Snapdragon 732G", ram: "6 GB", os: "Android 13" },
                { id: "Móvil 3", name: "Samsung Galaxy A15", cpu: "MediaTek Helio G99", ram: "6 GB", os: "Android 14" },
              ].map((m, i) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card/40 backdrop-blur border border-[oklch(0.7_0.18_180_/_0.2)] rounded-xl p-4"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-mono px-2 py-0.5 bg-accent/10 text-accent rounded">{m.id}</span>
                    <span className="text-xs text-muted-foreground">{m.os}</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{m.name}</h4>
                  <p className="text-sm text-muted-foreground">{m.cpu}</p>
                  <p className="text-sm text-accent">{m.ram} RAM</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </SlideSection>

      {/* Resultados Section */}
      <SlideSection id="resultados">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-accent/10 text-accent rounded-full mb-4"
          >
            Sección 05
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-purple mb-4">Resultados de Medición</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Métricas de rendimiento por dispositivo y acción
          </p>
        </div>

        {/* Metrics highlight */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <MetricCard label="FPS Máximo" value={139} color="cyan" delay={0} />
          <MetricCard label="Heap Máximo" value="163" unit="MB" color="blue" delay={0.1} />
          <MetricCard label="Dispositivos" value={6} color="purple" delay={0.2} />
          <MetricCard label="Bloques Test" value={1000} color="green" delay={0.3} />
        </div>

        {/* PC Results Table */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Monitor className="w-5 h-5 text-primary" />
            Resultados en Computadores
          </h3>
          <div className="bg-card/30 backdrop-blur border border-border/50 rounded-xl overflow-hidden">
            <DataTable
              columns={[
                { key: "device", header: "Dispositivo" },
                { key: "action", header: "Acción" },
                { key: "fps", header: "FPS", className: "text-center" },
                { key: "heap", header: "Heap (MB)", className: "text-center" },
                { key: "ram", header: "RAM JS (MB)", className: "text-center" },
              ]}
              data={[
                { device: <span className="font-mono text-primary">PC 1</span>, action: "Estado inicial", fps: 60, heap: "42.28", ram: "40.93" },
                { device: <span className="font-mono text-primary">PC 1</span>, action: "Agregar 1000 bloques", fps: 52, heap: "62.49", ram: "73.61" },
                { device: <span className="font-mono text-primary">PC 1</span>, action: "Eliminar bloques", fps: 60, heap: "126.80", ram: "116.80" },
                { device: <span className="font-mono text-accent">PC 2</span>, action: "Estado inicial", fps: 139, heap: "84.82", ram: "85.71" },
                { device: <span className="font-mono text-accent">PC 2</span>, action: "Agregar 1000 bloques", fps: 17, heap: "125.20", ram: "113.20" },
                { device: <span className="font-mono text-[oklch(0.65_0.2_300)]">PC 3</span>, action: "Estado inicial", fps: 60, heap: "56.59", ram: "52.27" },
                { device: <span className="font-mono text-[oklch(0.65_0.2_300)]">PC 3</span>, action: "Agregar 1000 bloques", fps: 16, heap: "79.00", ram: "89.64" },
              ]}
            />
          </div>
        </div>

        {/* Interpretation card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-xl p-6"
        >
          <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            Interpretación Clave
          </h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">▸</span>
              <span><strong className="text-foreground">PC 1</strong> mantuvo FPS estables (52-60) incluso con 1000 bloques, gracias a su Intel Ultra 7 y 16GB RAM.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-1">▸</span>
              <span><strong className="text-foreground">PC 2</strong> tuvo caída drástica de 139 a 17 FPS - limitación por sus 8GB de RAM.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[oklch(0.65_0.2_300)] mt-1">▸</span>
              <span><strong className="text-foreground">PC 3</strong> con GPU integrada Radeon mostró limitaciones en renderizado intensivo (60→16 FPS).</span>
            </li>
          </ul>
        </motion.div>
      </SlideSection>

      {/* Comparativa RISC vs CISC */}
      <SlideSection id="comparativa" className="bg-grid">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-primary/10 text-primary rounded-full mb-4"
          >
            Sección 06
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-cyan">RISC</span> vs <span className="text-gradient-purple">CISC</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Comparativa de rendimiento entre arquitecturas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* CISC */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card/40 backdrop-blur border border-primary/30 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Monitor className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">CISC</h3>
                <p className="text-xs text-muted-foreground">Complex Instruction Set Computing</p>
              </div>
            </div>
            <div className="space-y-4">
              <ProgressBar label="FPS Inicial (promedio)" value={86} max={150} color="blue" delay={0} />
              <ProgressBar label="FPS con 1000 bloques" value={28} max={150} color="cyan" delay={0.1} />
              <ProgressBar label="Heap Memory (MB)" value={125} max={200} color="purple" delay={0.2} />
            </div>
            <div className="mt-4 p-3 bg-primary/5 rounded-lg">
              <p className="text-xs text-muted-foreground">
                <span className="text-primary font-semibold">✓</span> Mejor rendimiento en tareas gráficas intensivas y cálculos complejos
              </p>
            </div>
          </motion.div>

          {/* RISC */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card/40 backdrop-blur border border-accent/30 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Smartphone className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">RISC</h3>
                <p className="text-xs text-muted-foreground">Reduced Instruction Set Computing</p>
              </div>
            </div>
            <div className="space-y-4">
              <ProgressBar label="FPS Inicial (promedio)" value={35} max={150} color="green" delay={0} />
              <ProgressBar label="FPS con 1000 bloques" value={26} max={150} color="cyan" delay={0.1} />
              <ProgressBar label="Heap Memory (MB)" value={10} max={200} color="purple" delay={0.2} />
            </div>
            <div className="mt-4 p-3 bg-accent/5 rounded-lg">
              <p className="text-xs text-muted-foreground">
                <span className="text-accent font-semibold">✓</span> Optimizado para eficiencia energética, limitado en gráficos complejos
              </p>
            </div>
          </motion.div>
        </div>

        {/* Comparative table */}
        <div className="bg-card/30 backdrop-blur border border-border/50 rounded-xl overflow-hidden">
          <DataTable
            columns={[
              { key: "comparison", header: "Comparativa" },
              { key: "fpsDiff", header: "Dif. FPS", className: "text-center" },
              { key: "heapDiff", header: "Dif. Heap", className: "text-center" },
              { key: "observation", header: "Observación" },
            ]}
            data={[
              { comparison: "PC 1 vs PC 2", fpsDiff: <span className="text-primary">67.31%</span>, heapDiff: "47.67%", observation: "PC 1 mucho más estable bajo carga" },
              { comparison: "Móvil 1 vs Móvil 2", fpsDiff: <span className="text-accent">77.97%</span>, heapDiff: "0%", observation: "iPhone 17 Pro dominante por chip A19" },
              { comparison: "Mejor PC vs Mejor Móvil", fpsDiff: <span className="text-[oklch(0.75_0.2_145)]">88.06%</span>, heapDiff: "47.67%", observation: "CISC supera ampliamente a RISC en 3D" },
            ]}
          />
        </div>
      </SlideSection>

      {/* JMeter Section */}
      <SlideSection id="jmeter">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-accent/10 text-accent rounded-full mb-4"
          >
            Sección 07
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-purple mb-4">Pruebas de Carga</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Apache JMeter - Simulación de usuarios concurrentes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {[
            { users: 20, time: "6 ms", throughput: "2925 req/s", error: "0.01%", color: "cyan" as const },
            { users: 40, time: "7 ms", throughput: "507 req/s", error: "0.01%", color: "blue" as const },
            { users: 60, time: "9 ms", throughput: "682 req/s", error: "0.01%", color: "purple" as const },
          ].map((test, i) => (
            <motion.div
              key={test.users}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card/40 backdrop-blur border border-border/50 rounded-2xl p-6 text-center"
            >
              <div className="text-5xl font-bold text-gradient-cyan mb-2">{test.users}</div>
              <p className="text-sm text-muted-foreground mb-4">Usuarios Concurrentes</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Tiempo promedio</span>
                  <span className="text-sm font-mono text-foreground">{test.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Throughput</span>
                  <span className="text-sm font-mono text-primary">{test.throughput}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Tasa de error</span>
                  <span className="text-sm font-mono text-[oklch(0.75_0.2_145)]">{test.error}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-accent/5 to-primary/5 border border-accent/20 rounded-xl p-6"
        >
          <h4 className="font-semibold text-foreground mb-3">Conclusión de las Pruebas de Carga</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            A medida que aumentan los usuarios concurrentes (20→60), el tiempo de respuesta crece de 6ms a 9ms 
            y el consumo de CPU/RAM aumenta significativamente. Sin embargo, la tasa de error se mantuvo 
            extremadamente baja (0.01%), demostrando la estabilidad del servidor local bajo carga moderada.
          </p>
        </motion.div>
      </SlideSection>

      {/* Web Workers Section */}
      <SlideSection id="web-workers" className="bg-grid">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-primary/10 text-primary rounded-full mb-4"
          >
            Sección 08
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-cyan mb-4">Computación Paralela</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Web Workers - Distribución de carga en hilos secundarios
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* Normal vs Paralelo comparison */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card/40 backdrop-blur border border-border/50 rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Layers className="w-5 h-5 text-muted-foreground" />
              Modo Normal (Secuencial)
            </h3>
            <div className="space-y-4">
              {[
                { blocks: 500, fps: 65, time: "591.60 ms", lag: "No" },
                { blocks: 1000, fps: 18, time: "1034.70 ms", lag: "No" },
                { blocks: 1500, fps: 16, time: "1534.30 ms", lag: "Sí" },
                { blocks: 2000, fps: 15, time: "2405.30 ms", lag: "Sí" },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between text-sm border-b border-border/30 pb-2">
                  <span className="text-muted-foreground">{row.blocks} bloques</span>
                  <div className="flex gap-4">
                    <span className="font-mono text-foreground">{row.fps} FPS</span>
                    <span className="font-mono text-primary">{row.time}</span>
                    <span className={row.lag === "Sí" ? "text-destructive" : "text-[oklch(0.75_0.2_145)]"}>{row.lag}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card/40 backdrop-blur border border-primary/30 rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Modo Paralelo (Web Workers)
            </h3>
            <div className="space-y-4">
              {[
                { blocks: 500, fps: 66, time: "476.00 ms", lag: "No" },
                { blocks: 1000, fps: 18, time: "1301.50 ms", lag: "No" },
                { blocks: 1500, fps: 16, time: "1396.30 ms", lag: "Sí (leve)" },
                { blocks: 2000, fps: 15, time: "2192.20 ms", lag: "Sí" },
              ].map((row, i) => (
                <div key={i} className="flex items-center justify-between text-sm border-b border-border/30 pb-2">
                  <span className="text-muted-foreground">{row.blocks} bloques</span>
                  <div className="flex gap-4">
                    <span className="font-mono text-foreground">{row.fps} FPS</span>
                    <span className="font-mono text-primary">{row.time}</span>
                    <span className={row.lag.includes("Sí") ? "text-[oklch(0.7_0.2_50)]" : "text-[oklch(0.75_0.2_145)]"}>{row.lag}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Key insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 via-transparent to-accent/10 border border-primary/20 rounded-xl p-6"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl shrink-0">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Beneficios del Paralelismo</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Con 500 bloques, el modo paralelo redujo el tiempo de respuesta en ~20%</li>
                <li>• Los Web Workers distribuyen tareas en hilos secundarios, liberando el hilo principal</li>
                <li>• Menor saturación del event loop de JavaScript durante renderizado 3D</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </SlideSection>

      {/* Monitoreo Section */}
      <SlideSection id="monitoreo">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-accent/10 text-accent rounded-full mb-4"
          >
            Sección 09
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-purple mb-4">Monitoreo en Tiempo Real</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Prometheus + Grafana - Métricas del sistema operativo
          </p>
        </div>

        {/* PromQL queries showcase */}
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          {[
            { metric: "Uso de CPU (%)", query: "100 - (avg(rate(node_cpu_seconds_total{mode='idle'}[5m])) * 100)" },
            { metric: "RAM Usada (MB)", query: "(node_memory_MemTotal_bytes - node_memory_MemAvailable_bytes) / 1024 / 1024" },
            { metric: "Carga del Sistema", query: "node_load1" },
            { metric: "Tráfico de Red", query: "rate(node_network_receive_bytes_total[5m]) / 1024" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card/30 backdrop-blur border border-border/50 rounded-xl p-4"
            >
              <p className="text-sm font-semibold text-foreground mb-2">{item.metric}</p>
              <code className="text-xs font-mono text-primary/80 bg-secondary/50 px-2 py-1 rounded block overflow-x-auto">
                {item.query}
              </code>
            </motion.div>
          ))}
        </div>

        {/* Results table */}
        <div className="bg-card/30 backdrop-blur border border-border/50 rounded-xl overflow-hidden mb-8">
          <DataTable
            columns={[
              { key: "scenario", header: "Escenario" },
              { key: "cpu", header: "CPU Pico", className: "text-center" },
              { key: "ram", header: "RAM Pico", className: "text-center" },
              { key: "load", header: "Carga", className: "text-center" },
            ]}
            data={[
              { scenario: "Juego inactivo (baseline)", cpu: "26%", ram: "973 MB", load: "2.3-2.7" },
              { scenario: "500 bloques - Normal", cpu: "29%", ram: "9,359 MB", load: "4.7" },
              { scenario: "1000 bloques - Normal", cpu: "30.1%", ram: "9,321 MB", load: "4.2" },
              { scenario: "1000 bloques - Paralelo", cpu: "30.2%", ram: "10,086 MB", load: "Más estable" },
              { scenario: "JMeter 20 usuarios", cpu: "31.1%", ram: "9,796 MB", load: "4.6" },
              { scenario: "JMeter 60 usuarios", cpu: <span className="text-destructive font-semibold">37.1%</span>, ram: <span className="text-destructive font-semibold">10,245 MB</span>, load: ">5.0" },
            ]}
          />
        </div>

        {/* Interpretation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-card/20 border border-border/30 rounded-xl p-6"
        >
          <h4 className="font-semibold text-foreground mb-3">Correlación JMeter ↔ Grafana</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            La correlación entre las pruebas de JMeter y los dashboards de Grafana permitió observar en tiempo real 
            cómo las solicitudes concurrentes afectaban el rendimiento del sistema. Con 60 usuarios, el CPU alcanzó 
            37.1% y la RAM 10,245 MB, evidenciando la importancia del monitoreo en aplicaciones de alta carga.
          </p>
        </motion.div>
      </SlideSection>

      {/* Conclusiones Section */}
      <SlideSection id="conclusiones" className="bg-gradient-radial">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 text-xs font-medium tracking-widest uppercase bg-primary/10 text-primary rounded-full mb-4"
          >
            Sección 10
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-bold text-gradient-cyan mb-4">Conclusiones</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            {
              title: "Arquitecturas CISC vs RISC",
              content: "Los procesadores CISC demostraron mejor rendimiento y estabilidad en aplicaciones 3D intensivas. Los RISC priorizan eficiencia energética, aunque chips modernos como A19 Pro ofrecen resultados competitivos.",
              icon: <Cpu className="w-5 h-5" />,
              color: "cyan" as const
            },
            {
              title: "Jerarquía de Memoria",
              content: "Se evidenció el impacto de registros, caché y RAM. La saturación de caché L2/L3 causó caídas de FPS, y el Garbage Collector mostró comportamiento de marcado-barrido diferido.",
              icon: <Database className="w-5 h-5" />,
              color: "blue" as const
            },
            {
              title: "Computación Paralela",
              content: "Los Web Workers redujeron hasta 20% el tiempo de procesamiento al distribuir tareas en hilos secundarios, liberando el hilo principal de JavaScript.",
              icon: <Zap className="w-5 h-5" />,
              color: "purple" as const
            },
            {
              title: "Monitoreo y Observabilidad",
              content: "Prometheus + Grafana permitieron correlacionar métricas del SO con el comportamiento del juego, demostrando la importancia del monitoreo en producción.",
              icon: <LineChart className="w-5 h-5" />,
              color: "green" as const
            },
          ].map((item, i) => (
            <TechCard
              key={i}
              icon={item.icon}
              title={item.title}
              description={item.content}
              glowColor={item.color}
              delay={i * 0.1}
            />
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center pt-8 border-t border-border/30"
        >
          <p className="text-muted-foreground mb-4">
            Universidad Cooperativa de Colombia • San Juan de Pasto • Mayo 2026
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a
              href="https://github.com/guswill24/MemoriaVirtual.git"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-card/50 border border-border/50 rounded-full text-foreground hover:border-primary/50 transition-colors"
            >
              <GitBranch className="w-4 h-4" />
              Repositorio del Proyecto
            </a>
          </div>
        </motion.div>
      </SlideSection>
    </div>
  )
}
