"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Plus, Hash } from "lucide-react"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { POPULAR_TAGS } from "@/lib/types/character-form"

interface TagInputProps {
  value: string[]
  onChange: (tags: string[]) => void
  maxTags?: number
  placeholder?: string
  className?: string
  disabled?: boolean
}

export function TagInput({
  value,
  onChange,
  maxTags = 10,
  placeholder = "태그 입력 후 Enter",
  className,
  disabled = false,
}: TagInputProps) {
  const [inputValue, setInputValue] = React.useState("")
  const [isFocused, setIsFocused] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const addTag = React.useCallback(
    (tag: string) => {
      const trimmedTag = tag.trim().replace(/^#/, "")
      if (
        trimmedTag &&
        !value.includes(trimmedTag) &&
        value.length < maxTags
      ) {
        onChange([...value, trimmedTag])
      }
      setInputValue("")
    },
    [value, onChange, maxTags]
  )

  const removeTag = React.useCallback(
    (tagToRemove: string) => {
      onChange(value.filter((tag) => tag !== tagToRemove))
    },
    [value, onChange]
  )

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        e.preventDefault()
        addTag(inputValue)
      } else if (e.key === "Backspace" && !inputValue && value.length > 0) {
        removeTag(value[value.length - 1])
      }
    },
    [inputValue, value, addTag, removeTag]
  )

  // Filter suggestions based on input
  const suggestions = React.useMemo(() => {
    if (!inputValue) return []
    const searchTerm = inputValue.toLowerCase().replace(/^#/, "")
    return POPULAR_TAGS.filter(
      (tag) =>
        tag.toLowerCase().includes(searchTerm) && !value.includes(tag)
    ).slice(0, 5)
  }, [inputValue, value])

  // Popular tags not yet added
  const availablePopularTags = React.useMemo(() => {
    return POPULAR_TAGS.filter((tag) => !value.includes(tag)).slice(0, 8)
  }, [value])

  return (
    <div className={cn("space-y-3", className)}>
      {/* Input Container */}
      <div
        className={cn(
          "relative flex flex-wrap items-center gap-2 p-3",
          "rounded-xl border bg-background transition-all duration-200",
          isFocused
            ? "border-primary ring-[3px] ring-primary/20"
            : "border-input hover:border-primary/50",
          disabled && "opacity-50 cursor-not-allowed"
        )}
        onClick={() => inputRef.current?.focus()}
      >
        {/* Tags */}
        <AnimatePresence mode="popLayout">
          {value.map((tag) => (
            <motion.div
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              layout
            >
              <Badge
                variant="secondary"
                className={cn(
                  "gap-1 pl-2.5 pr-1.5 py-1 text-sm font-medium",
                  "bg-primary/10 text-primary hover:bg-primary/20",
                  "transition-colors cursor-default"
                )}
              >
                <Hash className="w-3 h-3" />
                {tag}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeTag(tag)
                  }}
                  className={cn(
                    "ml-1 p-0.5 rounded-full",
                    "hover:bg-primary/30 transition-colors"
                  )}
                  disabled={disabled}
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Input */}
        {value.length < maxTags && (
          <Input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={value.length === 0 ? placeholder : ""}
            className={cn(
              "flex-1 min-w-[120px] border-0 p-0 h-7",
              "focus-visible:ring-0 focus-visible:ring-offset-0",
              "placeholder:text-muted-foreground/60",
              "bg-transparent"
            )}
            disabled={disabled}
          />
        )}

        {/* Counter */}
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
          {value.length}/{maxTags}
        </span>
      </div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {suggestions.length > 0 && isFocused && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              "absolute z-10 w-full mt-1 p-2",
              "bg-popover border border-border rounded-xl shadow-lg"
            )}
          >
            <p className="text-xs text-muted-foreground px-2 pb-2">
              추천 태그
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => addTag(tag)}
                  className={cn(
                    "px-2.5 py-1 text-sm rounded-lg",
                    "bg-muted hover:bg-primary/10 hover:text-primary",
                    "transition-colors"
                  )}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popular Tags */}
      {value.length < maxTags && availablePopularTags.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <Plus className="w-3 h-3" />
            인기 태그
          </p>
          <div className="flex flex-wrap gap-1.5">
            {availablePopularTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => addTag(tag)}
                disabled={disabled}
                className={cn(
                  "px-2.5 py-1 text-xs rounded-lg",
                  "bg-muted/50 text-muted-foreground",
                  "hover:bg-primary/10 hover:text-primary",
                  "transition-colors",
                  disabled && "opacity-50 cursor-not-allowed"
                )}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
