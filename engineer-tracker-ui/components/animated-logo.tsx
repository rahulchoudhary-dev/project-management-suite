"use client"

import { motion } from "framer-motion"
import { Code, Sparkles } from "lucide-react"

interface AnimatedLogoProps {
  size?: "sm" | "md" | "lg"
  showText?: boolean
  className?: string
}

export function AnimatedLogo({ size = "md", showText = true, className = "" }: AnimatedLogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  }

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  }

  const textSizes = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl",
  }

  return (
    div
      className={`flex items-center gap-3 ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      div
        className={`${sizeClasses[size]} bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden`}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        {/* Animated background sparkles */}
        div
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 80%, rgba(255,255,255,0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.3) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.3) 0%, transparent 50%)",
            ],
          }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <Code className={`${iconSizes[size]} text-white z-10`} />
        div
          className="absolute top-1 right-1"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <Sparkles className="w-2 h-2 text-white" />
        </motion.div>
      </motion.div>

      {showText && (
        div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col"
        >
          span
            className={`font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent ${textSizes[size]}`}
            whileHover={{ scale: 1.05 }}
          >
            Creative Glu
          </motion.span>
          <span
            className={`text-muted-foreground ${size === "sm" ? "text-xs" : size === "md" ? "text-sm" : "text-base"} -mt-1`}
          >
            Task Tracker
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}
