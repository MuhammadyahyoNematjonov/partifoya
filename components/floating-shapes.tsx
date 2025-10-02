"use client"

import { useEffect, useState } from "react"

export function FloatingShapes() {
  const [shapes, setShapes] = useState<
    Array<{ id: number; type: string; left: string; delay: string; duration: string }>
  >([])

  useEffect(() => {
    const shapeTypes = ["circle", "square", "triangle"]
    const shapeCount = window.innerWidth > 768 ? 15 : 8

    const newShapes = Array.from({ length: shapeCount }, (_, i) => ({
      id: i,
      type: shapeTypes[Math.floor(Math.random() * shapeTypes.length)],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 15}s`,
      duration: `${Math.random() * 10 + 15}s`,
    }))

    setShapes(newShapes)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {shapes.map((shape) => (
        <div
          key={shape.id}
          className={`absolute opacity-10 animate-float ${
            shape.type === "circle"
              ? "w-12 h-12 border-2 border-foreground/30 rounded-full"
              : shape.type === "square"
                ? "w-12 h-12 border-2 border-foreground/30 rotate-45"
                : "w-0 h-0 border-l-[24px] border-l-transparent border-r-[24px] border-r-transparent border-b-[42px] border-b-foreground/30"
          }`}
          style={{
            left: shape.left,
            animationDelay: shape.delay,
            animationDuration: shape.duration,
          }}
        />
      ))}
    </div>
  )
}
