"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { PersonalityTraits, PERSONALITY_LABELS } from "@/lib/types/character-form"

interface PersonalitySliderProps {
  value: PersonalityTraits
  onChange: (traits: PersonalityTraits) => void
  className?: string
  disabled?: boolean
}

interface SliderItemProps {
  label: string
  minLabel: string
  maxLabel: string
  value: number
  onChange: (value: number) => void
  disabled?: boolean
}

function SliderItem({
  label,
  minLabel,
  maxLabel,
  value,
  onChange,
  disabled = false,
}: SliderItemProps) {
  const [isDragging, setIsDragging] = React.useState(false)
  const sliderRef = React.useRef<HTMLDivElement>(null)

  const updateValue = React.useCallback(
    (clientX: number) => {
      if (!sliderRef.current || disabled) return

      const rect = sliderRef.current.getBoundingClientRect()
      const x = clientX - rect.left
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
      onChange(Math.round(percentage))
    },
    [onChange, disabled]
  )

  const handleMouseDown = React.useCallback(
    (e: React.MouseEvent) => {
      if (disabled) return
      setIsDragging(true)
      updateValue(e.clientX)
    },
    [disabled, updateValue]
  )

  const handleTouchStart = React.useCallback(
    (e: React.TouchEvent) => {
      if (disabled) return
      setIsDragging(true)
      updateValue(e.touches[0].clientX)
    },
    [disabled, updateValue]
  )

  React.useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      updateValue(e.clientX)
    }

    const handleTouchMove = (e: TouchEvent) => {
      updateValue(e.touches[0].clientX)
    }

    const handleEnd = () => {
      setIsDragging(false)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleEnd)
    document.addEventListener("touchmove", handleTouchMove)
    document.addEventListener("touchend", handleEnd)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleEnd)
      document.removeEventListener("touchmove", handleTouchMove)
      document.removeEventListener("touchend", handleEnd)
    }
  }, [isDragging, updateValue])

  // Determine which label is active based on value
  const isMinActive = value < 40
  const isMaxActive = value > 60
  const isNeutral = value >= 40 && value <= 60

  return (
    <div className="space-y-2">
      {/* Label */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground font-medium">{label}</span>
        <span className="text-xs text-muted-foreground/70 tabular-nums">
          {value}%
        </span>
      </div>

      {/* Slider Container */}
      <div
        ref={sliderRef}
        className={cn(
          "relative h-10 flex items-center cursor-pointer select-none touch-none",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* Track */}
        <div className="absolute inset-x-0 h-2 rounded-full bg-muted overflow-hidden">
          {/* Gradient Fill */}
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary/40 to-primary rounded-full"
            initial={false}
            animate={{ width: `${value}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>

        {/* Thumb */}
        <motion.div
          className={cn(
            "absolute w-5 h-5 -ml-2.5 rounded-full",
            "bg-primary shadow-lg shadow-primary/25",
            "border-2 border-background",
            isDragging && "scale-110",
            "transition-transform"
          )}
          initial={false}
          animate={{ left: `${value}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      </div>

      {/* Min/Max Labels */}
      <div className="flex items-center justify-between text-xs">
        <span
          className={cn(
            "transition-colors",
            isMinActive
              ? "text-primary font-medium"
              : "text-muted-foreground/60"
          )}
        >
          {minLabel}
        </span>
        {isNeutral && (
          <span className="text-primary/70 font-medium">중립</span>
        )}
        <span
          className={cn(
            "transition-colors",
            isMaxActive
              ? "text-primary font-medium"
              : "text-muted-foreground/60"
          )}
        >
          {maxLabel}
        </span>
      </div>
    </div>
  )
}

export function PersonalitySlider({
  value,
  onChange,
  className,
  disabled = false,
}: PersonalitySliderProps) {
  const updateTrait = React.useCallback(
    (trait: keyof PersonalityTraits, newValue: number) => {
      onChange({
        ...value,
        [trait]: newValue,
      })
    },
    [value, onChange]
  )

  const traits = [
    { key: "friendliness" as const, label: "친밀도" },
    { key: "formality" as const, label: "말투" },
    { key: "humor" as const, label: "유머감각" },
    { key: "confidence" as const, label: "자신감" },
    { key: "mystery" as const, label: "신비로움" },
  ]

  return (
    <div className={cn("space-y-6", className)}>
      {traits.map((trait) => (
        <SliderItem
          key={trait.key}
          label={trait.label}
          minLabel={PERSONALITY_LABELS[trait.key].min}
          maxLabel={PERSONALITY_LABELS[trait.key].max}
          value={value[trait.key]}
          onChange={(v) => updateTrait(trait.key, v)}
          disabled={disabled}
        />
      ))}
    </div>
  )
}
