"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Star, GitFork, Eye, Calendar, Folder } from "lucide-react"
import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"

const projects = [
  {
    title: "Portfolio Website",
    description: "Zamonaviy va interaktiv portfolio veb-sayti. Next.js va Tailwind CSS yordamida yaratilgan.",
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    demoUrl: "#",
    githubUrl: "#",
    stars: 24,
    forks: 8,
    views: 156,
    date: "2024",
    icon: Folder,
  },
  {
    title: "E-commerce Platform",
    description: "To'liq funksional onlayn do'kon platformasi. Mahsulotlar, savat va to'lov tizimi bilan.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    demoUrl: "#",
    githubUrl: "#",
    stars: 42,
    forks: 15,
    views: 289,
    date: "2024",
    icon: Folder,
  },
  {
    title: "Task Management App",
    description: "Vazifalarni boshqarish uchun qulay ilova. Drag & drop va real-time yangilanishlar.",
    tags: ["React", "Firebase", "Tailwind CSS"],
    demoUrl: "#",
    githubUrl: "#",
    stars: 18,
    forks: 6,
    views: 124,
    date: "2024",
    icon: Folder,
  },
  {
    title: "Weather Dashboard",
    description: "Ob-havo ma'lumotlarini ko'rsatuvchi dashboard. API integratsiyasi va grafiklar.",
    tags: ["JavaScript", "API", "Chart.js", "CSS"],
    demoUrl: "#",
    githubUrl: "#",
    stars: 31,
    forks: 12,
    views: 203,
    date: "2023",
    icon: Folder,
  },
  {
    title: "Blog Platform",
    description: "Markdown qo'llab-quvvatlaydigan blog platformasi. CMS va SEO optimizatsiyasi.",
    tags: ["Next.js", "MDX", "Prisma", "PostgreSQL"],
    demoUrl: "#",
    githubUrl: "#",
    stars: 56,
    forks: 22,
    views: 412,
    date: "2024",
    icon: Folder,
  },
  {
    title: "Chat Application",
    description: "Real-time chat ilovasi. Guruh suhbatlari va fayl yuborish imkoniyati.",
    tags: ["React", "Socket.io", "Node.js", "Express"],
    demoUrl: "#",
    githubUrl: "#",
    stars: 38,
    forks: 14,
    views: 267,
    date: "2023",
    icon: Folder,
  },
]

export function ProjectsGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project, index) => (
        <ProjectCard key={project.title} project={project} index={index} />
      ))}
    </div>
  )
}

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })
  const Icon = project.icon

  return (
    <Card
      ref={ref}
      className={cn(
        "group relative overflow-hidden border-2 border-border/50 hover:border-foreground/20 transition-all duration-500 hover:shadow-2xl hover:shadow-foreground/5",
        isInView && "animate-fade-in-up",
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-transparent to-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="h-1 bg-gradient-to-r from-transparent via-foreground to-transparent opacity-20 group-hover:opacity-100 transition-opacity duration-500" />

      <CardHeader className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-foreground/5 group-hover:bg-foreground/10 transition-colors duration-300">
            <Icon className="w-6 h-6 text-foreground group-hover:scale-110 transition-transform duration-300" />
          </div>

          <Badge variant="outline" className="gap-1.5 border-foreground/20">
            <Calendar className="w-3 h-3" />
            {project.date}
          </Badge>
        </div>

        <CardTitle className="text-2xl group-hover:text-foreground/80 transition-colors duration-300">
          {project.title}
        </CardTitle>
        <CardDescription className="text-base leading-relaxed mt-2">{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 relative">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Star className="w-4 h-4" />
            <span>{project.stars}</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <GitFork className="w-4 h-4" />
            <span>{project.forks}</span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-foreground transition-colors">
            <Eye className="w-4 h-4" />
            <span>{project.views}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="text-xs hover:bg-foreground hover:text-background transition-colors duration-300 cursor-default"
            >
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            asChild
            size="sm"
            className="flex-1 bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 group/btn"
          >
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:rotate-45 transition-transform duration-300" />
              Demo
            </a>
          </Button>

          <Button
            asChild
            size="sm"
            variant="outline"
            className="flex-1 border-foreground/20 hover:bg-foreground hover:text-background transition-all duration-300 group/btn bg-transparent"
          >
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform duration-300" />
              Code
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
