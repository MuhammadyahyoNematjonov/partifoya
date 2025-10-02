"use client"

import type React from "react"

import { Mail, MessageCircle, Phone, Send, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"

const contacts = [
  {
    icon: MessageCircle,
    label: "Telegram",
    value: "@M2008_31",
    href: "https://t.me/M2008_31",
    description: "Tezkor javob",
  },
  {
    icon: Mail,
    label: "Email",
    value: "nematjonovmuhammadyahyo1@gmail.com",
    href: "mailto:nematjonovmuhammadyahyo1@gmail.com",
    description: "Rasmiy murojaat",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+998 88 373 03 31",
    href: "tel:+998883730331",
    description: "To'g'ridan-to'g'ri aloqa",
  },
]

const additionalInfo = [
  {
    icon: MapPin,
    label: "Manzil",
    value: "Toshkent, O'zbekiston",
  },
  {
    icon: Clock,
    label: "Ish vaqti",
    value: "Dush - Juma, 9:00 - 18:00",
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-foreground/5 dark:bg-foreground/10 text-sm font-semibold border border-foreground/10">
              📬 Aloqa
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-foreground">Men bilan bog'laning</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Loyihangiz haqida gaplashishga tayyorman. Keling, birgalikda ajoyib narsalarni yaratamiz!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="group border-2 border-border hover:border-foreground/20 transition-all duration-300 hover:shadow-2xl animate-slide-in-left">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Send className="w-6 h-6" />
                Xabar yuborish
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold">
                    Ismingiz
                  </label>
                  <Input
                    id="name"
                    placeholder="Ismingizni kiriting"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="border-2 focus:border-foreground/50 transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-2 focus:border-foreground/50 transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold">
                    Xabar
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Xabaringizni yozing..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="border-2 focus:border-foreground/50 transition-colors min-h-[150px]"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-foreground text-background hover:bg-foreground/90 font-bold py-6 text-lg group"
                >
                  Yuborish
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6 animate-slide-in-right">
            <div className="space-y-4">
              {contacts.map((contact, index) => {
                const Icon = contact.icon
                return (
                  <Card
                    key={contact.label}
                    className="group hover:scale-[1.02] transition-all duration-300 border-2 border-border hover:border-foreground/20 hover:shadow-xl"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="p-6">
                      <a
                        href={contact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4"
                      >
                        <div className="w-14 h-14 rounded-xl bg-foreground/10 dark:bg-foreground/20 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                          <Icon className="w-7 h-7 text-foreground" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg mb-1">{contact.label}</h4>
                          <p className="text-sm text-muted-foreground mb-1">{contact.description}</p>
                          <p className="text-sm font-medium break-all">{contact.value}</p>
                        </div>
                        <Send className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 group-hover:text-foreground transition-all" />
                      </a>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {additionalInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <Card
                    key={info.label}
                    className="border-2 border-border hover:border-foreground/20 transition-all duration-300 hover:shadow-lg"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-foreground/10 dark:bg-foreground/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-foreground" />
                        </div>
                        <div>
                          <h4 className="font-bold mb-1">{info.label}</h4>
                          <p className="text-sm text-muted-foreground">{info.value}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* CTA Card */}
            <Card className="border-2 border-foreground/20 bg-foreground/5 dark:bg-foreground/10">
              <CardContent className="p-6 text-center">
                <h4 className="font-bold text-lg mb-2">Loyihangiz bormi?</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Keling, birgalikda muhokama qilamiz va hayotga tatbiq etamiz
                </p>
                <Button asChild className="bg-foreground text-background hover:bg-foreground/90 font-bold">
                  <a href="https://t.me/M2008_31" target="_blank" rel="noopener noreferrer">
                    Hoziroq boshlash
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
