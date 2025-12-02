"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Globe, Smartphone, Cpu, Server } from "lucide-react"
import { motion } from "framer-motion"

const highlights = [
  { icon: Globe, label: "Web & mobile apps" },
  { icon: Smartphone, label: "E-commerce" },
  { icon: Cpu, label: "AI & automation" },
  { icon: Server, label: "DevOps & hosting" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-white/3 rounded-full blur-[100px] animate-float-delayed pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-muted-foreground">
                Full-stack web studio · Web · Mobile · AI
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance leading-[1.1]"
            >
              Driven by your vision. <span className="text-gradient">Powered by our code.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              We design and build high-performance websites, web apps, mobile apps, and automations for teams that care
              about quality and speed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-6 group"
              >
                Book a free consultation
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-muted/50 bg-transparent rounded-full px-6"
              >
                View our work
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-6 pt-4"
            >
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:pl-8"
          >
            <div className="relative rounded-2xl glass-card p-6 glow-subtle gradient-border">
              {/* Fake dashboard/code preview */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-white/20" />
                  <div className="h-3 w-3 rounded-full bg-white/20" />
                  <div className="h-3 w-3 rounded-full bg-white/20" />
                  <span className="ml-4 text-xs text-muted-foreground font-mono">dashboard.tsx</span>
                </div>

                <div className="space-y-2 font-mono text-sm">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                    className="text-muted-foreground"
                  >
                    <span className="text-foreground/70">import</span>{" "}
                    <span className="text-foreground">{"{ Analytics }"}</span>{" "}
                    <span className="text-foreground/70">from</span>{" "}
                    <span className="text-emerald-400/80">{`'@/components'`}</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                    className="text-muted-foreground"
                  >
                    <span className="text-foreground/70">import</span>{" "}
                    <span className="text-foreground">{"{ useMetrics }"}</span>{" "}
                    <span className="text-foreground/70">from</span>{" "}
                    <span className="text-emerald-400/80">{`'@/hooks'`}</span>
                  </motion.div>
                  <div className="h-2" />
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 }}
                    className="text-muted-foreground"
                  >
                    <span className="text-foreground/70">export default function</span>{" "}
                    <span className="text-foreground">Dashboard</span>
                    <span className="text-foreground">{"() {"}</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 }}
                    className="pl-4 text-muted-foreground"
                  >
                    <span className="text-foreground/70">const</span> <span className="text-foreground">metrics</span>{" "}
                    <span className="text-foreground/70">=</span> <span className="text-foreground">useMetrics</span>
                    <span className="text-foreground">()</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 }}
                    className="pl-4 text-muted-foreground"
                  >
                    <span className="text-foreground/70">return</span> <span className="text-foreground">{"<"}</span>
                    <span className="text-foreground">Analytics</span>
                    <span className="text-foreground">{" data={metrics} />"}</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 }}
                    className="text-foreground"
                  >
                    {"}"}
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="flex gap-4 pt-4 border-t border-border/50"
                >
                  <div className="flex-1 rounded-xl bg-white/5 p-3 hover:bg-white/8 transition-colors">
                    <div className="text-xs text-muted-foreground">Build time</div>
                    <div className="text-lg font-semibold text-foreground">1.2s</div>
                  </div>
                  <div className="flex-1 rounded-xl bg-white/5 p-3 hover:bg-white/8 transition-colors">
                    <div className="text-xs text-muted-foreground">Performance</div>
                    <div className="text-lg font-semibold text-foreground">98/100</div>
                  </div>
                  <div className="flex-1 rounded-xl bg-white/5 p-3 hover:bg-white/8 transition-colors">
                    <div className="text-xs text-muted-foreground">Uptime</div>
                    <div className="text-lg font-semibold text-emerald-400">99.9%</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
