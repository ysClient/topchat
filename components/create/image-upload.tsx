"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, X, ImagePlus, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface ImageUploadProps {
  value: string
  onChange: (file: File | null, preview: string) => void
  variant?: "avatar" | "background"
  className?: string
  disabled?: boolean
}

export function ImageUpload({
  value,
  onChange,
  variant = "avatar",
  className,
  disabled = false,
}: ImageUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)

  const handleFileSelect = React.useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        return
      }

      setIsLoading(true)

      // Create preview URL
      const reader = new FileReader()
      reader.onloadend = () => {
        onChange(file, reader.result as string)
        setIsLoading(false)
      }
      reader.readAsDataURL(file)
    },
    [onChange]
  )

  const handleDrop = React.useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      if (disabled) return

      const file = e.dataTransfer.files[0]
      if (file) {
        handleFileSelect(file)
      }
    },
    [disabled, handleFileSelect]
  )

  const handleDragOver = React.useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      if (!disabled) {
        setIsDragging(true)
      }
    },
    [disabled]
  )

  const handleDragLeave = React.useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleInputChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        handleFileSelect(file)
      }
    },
    [handleFileSelect]
  )

  const handleRemove = React.useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onChange(null, "")
      if (inputRef.current) {
        inputRef.current.value = ""
      }
    },
    [onChange]
  )

  const isAvatar = variant === "avatar"

  return (
    <div
      className={cn(
        "relative group cursor-pointer",
        isAvatar ? "w-32 h-32" : "w-full aspect-[16/9]",
        className
      )}
      onClick={() => !disabled && inputRef.current?.click()}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleInputChange}
        disabled={disabled}
      />

      <AnimatePresence mode="wait">
        {value ? (
          // Image Preview
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
              "relative w-full h-full overflow-hidden",
              isAvatar ? "rounded-full" : "rounded-2xl",
              "border-2 border-border/50"
            )}
          >
            <img
              src={value}
              alt="Preview"
              className="w-full h-full object-cover"
            />

            {/* Overlay on hover */}
            <div
              className={cn(
                "absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100",
                "transition-opacity duration-200",
                "flex items-center justify-center gap-2"
              )}
            >
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="rounded-full"
                onClick={(e) => {
                  e.stopPropagation()
                  inputRef.current?.click()
                }}
              >
                <ImagePlus className="w-4 h-4" />
                변경
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="rounded-full"
                onClick={handleRemove}
              >
                <X className="w-4 h-4" />
                삭제
              </Button>
            </div>
          </motion.div>
        ) : (
          // Upload Placeholder
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              "w-full h-full flex flex-col items-center justify-center gap-3",
              isAvatar ? "rounded-full" : "rounded-2xl",
              "border-2 border-dashed transition-all duration-200",
              isDragging
                ? "border-primary bg-primary/10 scale-[1.02]"
                : "border-border/70 hover:border-primary/50 hover:bg-muted/50",
              disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-8 h-8 text-primary" />
              </motion.div>
            ) : (
              <>
                <div
                  className={cn(
                    "p-3 rounded-full",
                    "bg-muted/80",
                    "group-hover:bg-primary/10 transition-colors"
                  )}
                >
                  <Upload
                    className={cn(
                      "text-muted-foreground group-hover:text-primary transition-colors",
                      isAvatar ? "w-6 h-6" : "w-8 h-8"
                    )}
                  />
                </div>
                <div className="text-center px-4">
                  <p
                    className={cn(
                      "font-medium text-foreground/80",
                      isAvatar ? "text-xs" : "text-sm"
                    )}
                  >
                    {isAvatar ? "프로필 이미지" : "배경 이미지"}
                  </p>
                  <p
                    className={cn(
                      "text-muted-foreground mt-1",
                      isAvatar ? "text-[10px]" : "text-xs"
                    )}
                  >
                    {isDragging
                      ? "여기에 놓으세요"
                      : "클릭하거나 드래그하세요"}
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
