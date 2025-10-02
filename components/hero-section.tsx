"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Mail, Github, Linkedin, Code2, Sparkles, Zap, Download } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={cn("space-y-8", mounted && "animate-fade-in-left")}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-foreground/20 bg-foreground/5 backdrop-blur-sm animate-pulse-slow">
              <Sparkles className="w-4 h-4 text-foreground" />
              <span className="text-sm font-semibold">Full Stack Developer</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              <span className="text-foreground">Salom, Men</span>
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-foreground via-foreground/80 to-foreground bg-clip-text text-transparent animate-gradient">
                  Muhammadyahyo
                </span>
                <span className="absolute inset-0 blur-2xl bg-foreground/20 animate-pulse-slow" />
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl">
              Zamonaviy texnologiyalar bilan ishlashni yoqtiraman. Dasturlash va yangi loyihalarni amalga oshirish
              mening asosiy yo'nalishimdir. Men har doim yangi bilimlarga ochiqman!
            </p>

            <div className="flex items-center gap-4">
              <Button
                asChild
                size="icon"
                variant="outline"
                className="rounded-full border-2 hover:scale-110 transition-transform bg-transparent"
              >
                <a href="https://github.com/MuhammadyahyoNematjonov" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                size="icon"
                variant="outline"
                className="rounded-full border-2 hover:scale-110 transition-transform bg-transparent"
              >
                <a href="https://www.linkedin.com/in/muhammadyahyo-nematjonov/" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button
                asChild
                size="icon"
                variant="outline"
                className="rounded-full border-2 hover:scale-110 transition-transform bg-transparent"
              >
                <a href="mailto:nematjonovmuhammadyahyo1@gmail.com">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 font-semibold text-lg h-14 px-8 shadow-lg transition-all hover:scale-105 hover:shadow-2xl group"
              >
                <a href="./NAJOT TA'LIM MARKAZI MCHJ - Google Docs.pdf" download="./NAJOT TA'LIM MARKAZI MCHJ - Google Docs.pdf">
                  <Download className="mr-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                  Rezume yuklab olish
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-foreground text-foreground hover:bg-foreground hover:text-background font-semibold text-lg h-14 px-8 bg-transparent transition-all hover:scale-105 group"
              >
                <Link href="/projects">
                  <Code2 className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  Loyihalarim
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-foreground/60 text-foreground hover:bg-foreground/10 font-semibold text-lg h-14 px-8 bg-transparent transition-all hover:scale-105 group"
              >
                <Link href="/#contact">
                  <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Bog'lanish
                </Link>
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className={cn("relative", mounted && "animate-fade-in-right")}>
            <div className="relative w-full not-visited: max-w-md mx-auto aspect-[3/4] rounded-[50%] overflow-hidden border-4 border-foreground/20 shadow-2xl hover:shadow-foreground/20 transition-all duration-300 hover:scale-105 group h-[450px] ">
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/20 via-transparent to-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-gradient" />
              <div className="w-full h-full bg-accent rounded-3xl flex items-center justify-center text-9xl relative z-10">
                <img className="h-full w-full rounded-[50%]" src="./yahyo.jpg" alt="" />
              </div>
            </div>

            <div className="absolute -top-8 -left-8 w-20 h-20 bg-foreground/10 dark:bg-foreground/20 rounded-2xl flex items-center justify-center shadow-lg animate-float backdrop-blur-sm border-2 border-foreground/10 hover:scale-110 transition-transform group">
              <Code2 className="w-10 h-10 text-foreground group-hover:rotate-12 transition-transform" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-foreground/10 dark:bg-foreground/20 rounded-2xl flex items-center justify-center shadow-lg animate-float-delayed backdrop-blur-sm border-2 border-foreground/10 hover:scale-110 transition-transform group">
              <Zap className="w-10 h-10 text-foreground group-hover:scale-125 transition-transform" />
            </div>
            <div className="absolute top-1/2 -right-12 w-20 h-20 bg-foreground/10 dark:bg-foreground/20 rounded-2xl flex items-center justify-center shadow-lg animate-float-slow backdrop-blur-sm border-2 border-foreground/10 hover:scale-110 transition-transform group">
              <Sparkles className="w-10 h-10 text-foreground group-hover:rotate-180 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/40 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-foreground/40 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
