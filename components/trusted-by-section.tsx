"use client"

import { Building2, Rocket, Users, Layers } from "lucide-react"
import { motion } from "framer-motion"

const partners = [
  { icon: Rocket, label: "Startups" },
  { icon: Building2, label: "Agencies" },
  { icon: Users, label: "SMBs" },
  { icon: Layers, label: "Internal product teams" },
]

export function TrustedBySection() {
  return (
    <section className="py-16 border-y border-border/50 bg-white/[0.01]">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          <p className="text-sm text-muted-foreground uppercase tracking-wider">We work with</p>

          <div className="flex flex-wrap justify-center gap-8 lg:gap-16">
            {partners.map((partner, i) => (
              <motion.div
                key={partner.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-4 py-2 rounded-full glass-card cursor-default"
              >
                <partner.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-foreground font-medium text-sm">{partner.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            We partner with fast-moving teams who need reliable technical partners — not just code.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
