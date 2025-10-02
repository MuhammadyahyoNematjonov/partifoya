"use client"

import { useEffect, useState } from "react"

export function useCountUp(target: number, duration = 2000, delay = 0) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (target === 0) {
      setCount(0)
      return
    }

    const timeout = setTimeout(() => {
      const startTime = Date.now()
      const endTime = startTime + duration

      const timer = setInterval(() => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)

        setCount(Math.floor(progress * target))

        if (now >= endTime) {
          setCount(target)
          clearInterval(timer)
        }
      }, 16)

      return () => clearInterval(timer)
    }, delay)

    return () => clearTimeout(timeout)
  }, [target, duration, delay])

  return count
}
