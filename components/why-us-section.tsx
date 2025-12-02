"use client"

import { Users, Layers, MessageSquare, Zap } from "lucide-react"
import { motion } from "framer-motion"

const differentiators = [
  {
    icon: Users,
    title: "Senior-only team",
    description: "No juniors learning on your project. Every member is an experienced engineer.",
  },
  {
    icon: Layers,
    title: "End-to-end delivery",
    description: "From UX and system architecture to deployment and automations.",
  },
  {
    icon: MessageSquare,
    title: "Fast, transparent communication",
    description: "Direct access to the team. Async updates, shared boards, zero fluff.",
  },
  {
    icon: Zap,
    title: "Future-proof stack",
    description: "Modern, widely adopted technologies that scale with your business.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function WhyUsSection() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Why Cyclopseit</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">What sets us apart from other development teams</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {differentiators.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-center space-y-4 p-6 rounded-2xl glass-card"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="h-12 w-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto"
              >
                <item.icon className="h-6 w-6 text-foreground" />
              </motion.div>
              <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
