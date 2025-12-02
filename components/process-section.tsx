"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Search, FileText, Palette, Code, Rocket, RefreshCw } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
  { icon: Search, title: "Discover", description: "Understand your goals, users, and constraints" },
  { icon: FileText, title: "Define", description: "Scope, requirements, and technical approach" },
  { icon: Palette, title: "Design", description: "UI/UX design and system architecture" },
  { icon: Code, title: "Build", description: "Iterative development with regular demos" },
  { icon: Rocket, title: "Launch", description: "Deployment, testing, and go-live support" },
  { icon: RefreshCw, title: "Evolve", description: "Ongoing improvements and scaling" },
]

export function ProcessSection() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-white/[0.01]">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16"
        >
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">How we work</h2>
            <p className="text-muted-foreground max-w-xl">
              A proven process that delivers results on time and on budget
            </p>
          </div>
          <Button
            variant="outline"
            className="border-border/50 hover:bg-white/5 w-fit bg-transparent rounded-full group"
          >
            See our full process
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent origin-left"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative"
              >
                <div className="flex lg:flex-col items-start lg:items-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative z-10 h-12 w-12 rounded-full glass-card flex items-center justify-center shrink-0"
                  >
                    <step.icon className="h-5 w-5 text-foreground" />
                  </motion.div>
                  <div className="lg:text-center">
                    <div className="text-xs text-muted-foreground font-mono mb-1">0{index + 1}</div>
                    <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
