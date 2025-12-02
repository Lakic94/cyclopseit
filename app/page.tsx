import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { TrustedBySection } from "@/components/trusted-by-section"
import { ServicesSection } from "@/components/services-section"
import { WorkSection } from "@/components/work-section"
import { WhyUsSection } from "@/components/why-us-section"
import { ProcessSection } from "@/components/process-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background grid-background">
      <Navigation />
      <HeroSection />
      <TrustedBySection />
      <ServicesSection />
      <WorkSection />
      <WhyUsSection />
      <ProcessSection />
      <TechStackSection />
      <CTASection />
      <Footer />
    </main>
  )
}
