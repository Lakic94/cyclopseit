"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const projects = [
  {
    title: "Fintech Dashboard",
    tagline: "Real-time analytics platform for financial services",
    tags: ["Design", "Frontend", "Backend", "API"],
    outcomes: ["+30% user engagement", "From idea to launch in 8 weeks", "99.9% uptime"],
    featured: true,
  },
  {
    title: "E-commerce Platform",
    tagline: "Headless commerce solution with subscription support",
    tags: ["E-commerce", "Stripe", "CMS"],
    outcomes: ["+45% conversion rate", "3x faster page loads"],
    featured: false,
  },
  {
    title: "AI Writing Assistant",
    tagline: "GPT-powered content creation tool for marketers",
    tags: ["AI", "Frontend", "Backend"],
    outcomes: ["50K+ active users", "4.8 star rating"],
    featured: false,
  },
]

export function WorkSection() {
  return (
    <section id="work" className="py-24 lg:py-32 bg-white/[0.01]">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Selected work</h2>
            <p className="text-muted-foreground max-w-xl">A glimpse of what we've built for our partners</p>
          </div>
          <Button
            variant="ghost"
            className="hidden sm:flex text-muted-foreground hover:text-foreground hover:bg-transparent group"
          >
            View all projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Project */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:row-span-2"
          >
            <Card className="h-full glass-card border-border/50 overflow-hidden group rounded-2xl">
              <div className="aspect-video bg-white/[0.02] relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute bottom-4 left-4 right-4"
                >
                  <div className="h-32 rounded-xl glass-card p-4">
                    <div className="flex gap-2 mb-3">
                      <div className="h-2 w-2 rounded-full bg-white/30" />
                      <div className="h-2 w-2 rounded-full bg-white/30" />
                      <div className="h-2 w-2 rounded-full bg-white/30" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-3/4 bg-white/10 rounded" />
                      <div className="h-2 w-1/2 bg-white/10 rounded" />
                      <div className="h-2 w-2/3 bg-white/5 rounded" />
                    </div>
                  </div>
                </motion.div>
              </div>
              <CardHeader>
                <div className="flex flex-wrap gap-2 mb-2">
                  {projects[0].tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-mono text-foreground bg-white/10 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <CardTitle className="text-xl text-foreground">{projects[0].title}</CardTitle>
                <CardDescription className="text-muted-foreground">{projects[0].tagline}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {projects[0].outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {outcome}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="mt-6 border-border/50 hover:bg-white/5 bg-transparent rounded-full group"
                >
                  View case study
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Secondary Projects */}
          {projects.slice(1).map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
            >
              <Card className="glass-card border-border/50 group hover:border-border/80 transition-all duration-500 rounded-2xl overflow-hidden">
                <div className="aspect-[2/1] bg-white/[0.02] relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent" />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-mono text-muted-foreground bg-white/5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <CardTitle className="text-lg text-foreground">{project.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{project.tagline}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1">
                    {project.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Button variant="ghost" className="sm:hidden mt-8 w-full text-muted-foreground hover:text-foreground">
          View all projects
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  )
}
