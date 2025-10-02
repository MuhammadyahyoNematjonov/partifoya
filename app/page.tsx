import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { StatsSection } from "@/components/stats-section"
import { ContactSection } from "@/components/contact-section"
import { FloatingShapes } from "@/components/floating-shapes"
import { AnimatedBackground } from "@/components/animated-background"

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <AnimatedBackground />
      <FloatingShapes />

      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ContactSection />
    </main>
  )
}
