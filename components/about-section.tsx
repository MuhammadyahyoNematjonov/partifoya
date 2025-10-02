"use client"

import { Code, Lightbulb, Rocket, Palette, Database, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useInView } from "@/hooks/use-in-view"
import { useRef } from "react"

const aboutCards = [
  {
    icon: Code,
    title: "Dasturlash",
    description:
      "Python, JavaScript, HTML/CSS va boshqa zamonaviy texnologiyalar bilan ishlayman. Har doim yangi texnologiyalarni o'rganishga intilaman.",
  },
  {
    icon: Database,
    title: "Backend Development",
    description:
      "Ma'lumotlar bazasi va server tomonidagi dasturlash bilan tajribam bor. Samarali va xavfsiz API yarataman.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Foydalanuvchi tajribasiga e'tibor beraman. Chiroyli va qulay interfeys yaratishni yaxshi ko'raman.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Zamonaviy web ilovalar yarataman. Responsive va tez yuklanadigan saytlar ishlab chiqaman.",
  },
  {
    icon: Lightbulb,
    title: "Kreativlik",
    description:
      "Har bir loyihaga kreativ yondashuvni qo'llashni yoqtiraman. Oddiy g'oyalarni ajoyib mahsulotlarga aylantirishga harakat qilaman.",
  },
  {
    icon: Rocket,
    title: "Rivojlanish",
    description:
      "Doimiy o'rganish va rivojlanish mening asosiy printsipimdir. Har kuni yangi narsalarni o'rganishga vaqt ajrataman.",
  },
]

export function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section id="about" ref={ref} className="relative py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-foreground relative inline-block">
            Men haqimda
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-foreground/20 rounded-full">
              <span className="absolute inset-0 bg-foreground rounded-full animate-expand-width" />
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mt-8">
            Dasturlash va texnologiya sohasida faol ishlayman
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aboutCards.map((card, index) => {
            const Icon = card.icon
            return (
              <Card
                key={card.title}
                className={cn(
                  "group relative overflow-hidden border-2 border-border hover:border-foreground/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-card/50 backdrop-blur-sm",
                  isInView && "animate-fade-in-up",
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 via-transparent to-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardContent className="p-6 text-center relative z-10">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-foreground/10 dark:bg-foreground/20 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 border-2 border-foreground/10">
                    <Icon className="w-8 h-8 text-foreground group-hover:scale-110 transition-transform" />
                  </div>

                  <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{card.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
