"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { TONE_OPTIONS, ConversationTone } from "@/lib/types/character-form"

interface ToneSelectorProps {
  value: ConversationTone
  onChange: (tone: ConversationTone) => void
  className?: string
  disabled?: boolean
}

export function ToneSelector({
  value,
  onChange,
  className,
  disabled = false,
}: ToneSelectorProps) {
  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-3 gap-3", className)}>
      {TONE_OPTIONS.map((option) => {
        const isSelected = value === option.value

        return (
          <motion.button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            disabled={disabled}
            whileTap={{ scale: 0.97 }}
            className={cn(
              "relative flex flex-col items-start gap-1.5 p-4 rounded-xl",
              "border-2 transition-all duration-200 text-left",
              isSelected
                ? "border-primary bg-primary/5"
                : "border-border/50 bg-muted/20 hover:border-primary/30 hover:bg-muted/40",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            {/* Selected Check */}
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={cn(
                  "absolute top-2 right-2 w-5 h-5 rounded-full",
                  "bg-primary flex items-center justify-center"
                )}
              >
                <Check className="w-3 h-3 text-primary-foreground" />
              </motion.div>
            )}

            <span
              className={cn(
                "font-semibold transition-colors",
                isSelected ? "text-primary" : "text-foreground"
              )}
            >
              {option.label}
            </span>
            <span className="text-xs text-muted-foreground line-clamp-2">
              {option.description}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
