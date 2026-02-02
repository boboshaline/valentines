import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"

const ICONS = ["💖", "💘", "💕", "💗", "💓"]

type Love = {
  id: number
  left: number
  size: number
  duration: number
  icon: string
}

export default function FloatingLove() {
  const [loves, setLoves] = useState<Love[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      const love: Love = {
        id: Date.now(),
        left: Math.random() * 100,
        size: Math.random() * 20 + 18,
        duration: Math.random() * 3 + 4,
        icon: ICONS[Math.floor(Math.random() * ICONS.length)],
      }

      setLoves((prev) => [...prev, love])

      setTimeout(() => {
        setLoves((prev) => prev.filter((l) => l.id !== love.id))
      }, love.duration * 1000)
    }, 700)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-10">
      <AnimatePresence>
        {loves.map((love) => (
          <motion.span
            key={love.id}
            initial={{ y: "100vh", opacity: 0 }}
            animate={{ y: "-20vh", opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: love.duration,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              left: `${love.left}%`,
              fontSize: `${love.size}px`,
            }}
          >
            {love.icon}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  )
}
