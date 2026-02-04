"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { GENRES, CharacterGenre } from "@/lib/types/character-form"

interface GenreSelectorProps {
  value: string
  onChange: (genre: string) => void
  className?: string
  disabled?: boolean
}

export function GenreSelector({
  value,
  onChange,
  className,
  disabled = false,
}: GenreSelectorProps) {
  return (
    <div className={cn("grid grid-cols-3 sm:grid-cols-4 gap-2", className)}>
      {GENRES.map((genre) => {
        const isSelected = value === genre.value

        return (
          <motion.button
            key={genre.value}
            type="button"
            onClick={() => onChange(genre.value)}
            disabled={disabled}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "relative flex flex-col items-center justify-center gap-1.5",
              "p-3 rounded-xl border-2 transition-all duration-200",
              isSelected
                ? "border-primary bg-primary/10 shadow-sm"
                : "border-border/50 bg-muted/30 hover:border-primary/30 hover:bg-muted/50",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            {/* Selected Indicator */}
            {isSelected && (
              <motion.div
                layoutId="genre-indicator"
                className="absolute inset-0 rounded-xl border-2 border-primary"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}

            <span className="text-xl">{genre.emoji}</span>
            <span
              className={cn(
                "text-xs font-medium transition-colors",
                isSelected ? "text-primary" : "text-foreground/80"
              )}
            >
              {genre.label}
            </span>
          </motion.button>
        )
      })}
    </div>
  )
}
