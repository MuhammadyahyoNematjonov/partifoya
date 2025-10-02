import { SkillsShowcase } from "@/components/skills-showcase"
import { AnimatedBackground } from "@/components/animated-background"
import { FloatingShapes } from "@/components/floating-shapes"
import { Sparkles, Award } from "lucide-react"

export default function SkillsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <AnimatedBackground />
      <FloatingShapes />

      <div className="container mx-auto px-4 py-24">
        <div className="text-center mb-16 animate-fade-in-up space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-4">
            <Award className="w-4 h-4 text-foreground" />
            <span className="text-sm font-medium">Expertise</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-foreground relative inline-block">
            Ko'nikmalarim
            <Sparkles className="absolute -top-4 -right-8 w-8 h-8 text-foreground/40 animate-pulse" />
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Dasturlash tillari va texnologiyalar bilan tajribam va bilimlarim
          </p>
        </div>

        <SkillsShowcase />
      </div>
    </main>
  )
}
