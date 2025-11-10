"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import type { ReactNode } from "react"

interface EnhancedCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export function EnhancedCard({ children, className = "", hover = true, delay = 0 }: EnhancedCardProps) {
  return (
    div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={
        hover
          ? {
              y: -5,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
            }
          : undefined
      }
      className={className}
    >
      <Card className="border-border bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">{children}</Card>
    </motion.div>
  )
}
