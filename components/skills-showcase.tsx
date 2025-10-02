"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import {
  Code2,
  Palette,
  Globe,
  FileCode,
  Server,
  Database,
  Terminal,
  Boxes,
  GitBranch,
  Laptop,
  Figma,
  Container,
  Sparkles,
} from "lucide-react"

const skillCategories = [
  {
    category: "Frontend",
    description: "Foydalanuvchi interfeysi yaratish",
    skills: [
      { name: "React / Next.js", level: 90, icon: Code2 },
      { name: "TypeScript", level: 85, icon: FileCode },
      { name: "Tailwind CSS", level: 95, icon: Palette },
      { name: "HTML / CSS", level: 92, icon: Globe },
    ],
  },
  {
    category: "Backend",
    description: "Server va ma'lumotlar bazasi",
    skills: [
      { name: "Node.js", level: 80, icon: Server },
      { name: "Python", level: 85, icon: Terminal },
      { name: "Express", level: 75, icon: Boxes },
      { name: "PostgreSQL", level: 70, icon: Database },
    ],
  },
  {
    category: "Tools & Others",
    description: "Dasturlash vositalari",
    skills: [
      { name: "Git / GitHub", level: 88, icon: GitBranch },
      { name: "VS Code", level: 95, icon: Laptop },
      { name: "Figma", level: 78, icon: Figma },
      { name: "Docker", level: 65, icon: Container },
    ],
  },
]

export function SkillsShowcase() {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {skillCategories.map((category, categoryIndex) => (
        <SkillCategory key={category.category} {...category} delay={categoryIndex * 150} />
      ))}
    </div>
  )
}

function SkillCategory({
  category,
  description,
  skills,
  delay,
}: {
  category: string
  description: string
  skills: Array<{ name: string; level: number; icon: any }>
  delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <Card
      ref={ref}
      className={cn(
        "group relative overflow-hidden border-2 border-border/50 hover:border-foreground/20 transition-all duration-500 hover:shadow-2xl hover:shadow-foreground/5",
        isInView && "animate-fade-in-up",
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-transparent to-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="h-1 bg-gradient-to-r from-transparent via-foreground to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-500" />

      <CardContent className="p-8 relative">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-lg bg-foreground/10 group-hover:bg-foreground/20 transition-colors duration-300">
              <Sparkles className="w-5 h-5 text-foreground" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">{category}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <div className="space-y-6">
          {skills.map((skill, index) => (
            <SkillBar key={skill.name} {...skill} isInView={isInView} delay={delay + index * 100} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function SkillBar({
  name,
  level,
  icon: Icon,
  isInView,
  delay,
}: {
  name: string
  level: number
  icon: any
  isInView: boolean
  delay: number
}) {
  return (
    <div className="space-y-3 group/skill">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 font-semibold">
          <div className="p-2 rounded-lg bg-foreground/5 group-hover/skill:bg-foreground/10 transition-colors duration-300">
            <Icon className="w-4 h-4 text-foreground group-hover/skill:scale-110 transition-transform duration-300" />
          </div>
          <span className="group-hover/skill:text-foreground/80 transition-colors">{name}</span>
        </div>

        <Badge
          variant="outline"
          className="font-mono text-xs border-foreground/20 group-hover/skill:border-foreground/40 transition-colors"
        >
          {level}%
        </Badge>
      </div>

      <div className="relative h-2.5 bg-foreground/5 rounded-full overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-foreground rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isInView ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-background/30 to-transparent animate-shimmer" />
        </div>

        <div
          className="absolute inset-y-0 left-0 bg-foreground/20 rounded-full blur-sm opacity-0 group-hover/skill:opacity-100 transition-opacity duration-300"
          style={{
            width: isInView ? `${level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
