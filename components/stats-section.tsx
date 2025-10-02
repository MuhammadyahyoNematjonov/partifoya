"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { useCountUp } from "@/hooks/use-count-up"
import { Code2, FolderGit2, Calendar, TrendingUp } from "lucide-react"

const stats = [
  { value: 6, label: "Dasturlash Tillari", suffix: "", icon: Code2 },
  { value: 20, label: "Loyihalar", suffix: "+", icon: FolderGit2 },
  { value: 365, label: "Kod Yozgan Kunlar", suffix: "", icon: Calendar },
  { value: 100, label: "Motivatsiya", suffix: "%", icon: TrendingUp },
]

export function StatsSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section ref={ref} className="relative py-24 px-4">
      <div className="container mx-auto">
        <div className="relative rounded-3xl bg-card/50 backdrop-blur-sm border-2 border-border p-12 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-transparent to-foreground/5 animate-gradient" />

          <div className="absolute top-0 left-0 w-32 h-32 bg-foreground/5 rounded-br-full" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-foreground/5 rounded-tl-full" />

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatItem key={stat.label} {...stat} isInView={isInView} delay={index * 100} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StatItem({
  value,
  label,
  suffix,
  icon: Icon,
  isInView,
  delay,
}: {
  value: number
  label: string
  suffix: string
  icon: any
  isInView: boolean
  delay: number
}) {
  const count = useCountUp(isInView ? value : 0, 2000, delay)

  return (
    <div className="text-center group">
      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-foreground/10 dark:bg-foreground/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 border-2 border-foreground/10">
        <Icon className="w-6 h-6 text-foreground" />
      </div>

      <div className="text-5xl md:text-6xl font-black mb-3 text-foreground group-hover:scale-110 transition-transform">
        {count}
        {suffix}
      </div>
      <div className="text-muted-foreground font-medium text-lg">{label}</div>
    </div>
  )
}
