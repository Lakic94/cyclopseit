"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Lightbulb, Globe, Layout, ShoppingCart, Smartphone, Cpu } from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

const services = [
  {
    icon: Lightbulb,
    title: "Product Strategy & Discovery",
    description: "Define your product vision, validate ideas, and create a roadmap that delivers results.",
    tags: ["Research", "Workshops", "Roadmapping"],
  },
  {
    icon: Globe,
    title: "Web App & SaaS Development",
    description: "Custom web applications built for scale, security, and exceptional user experience.",
    tags: ["Next.js", "Node.js", "Postgres"],
  },
  {
    icon: Layout,
    title: "Websites & Landing Pages",
    description: "High-converting marketing sites and landing pages that capture attention and drive action.",
    tags: ["Next.js", "Tailwind", "CMS"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce & Subscriptions",
    description: "Online stores and subscription platforms that maximize revenue and retention.",
    tags: ["Shopify", "Stripe", "Custom"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps & PWAs",
    description: "Native-feeling mobile experiences that work across all devices and platforms.",
    tags: ["React Native", "PWA", "iOS/Android"],
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    description: "Intelligent solutions that automate workflows and unlock new capabilities.",
    tags: ["OpenAI", "LangChain", "Workflows"],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4 mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">What we build</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">End-to-end digital solutions tailored to your needs</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Link href="#" className="group block h-full">
                <Card className="h-full glass-card border-border/50 hover:border-border transition-all duration-500 rounded-2xl overflow-hidden">
                  <CardHeader>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                      className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-white/10 transition-colors"
                    >
                      <service.icon className="h-5 w-5 text-foreground" />
                    </motion.div>
                    <CardTitle className="text-lg text-foreground flex items-center gap-2">
                      {service.title}
                      <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs font-mono text-muted-foreground bg-white/5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
