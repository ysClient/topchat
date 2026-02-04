"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Check, User, Image, Sparkles, MessageSquare } from "lucide-react"
import { cn } from "@/lib/utils"
import { FORM_STEPS } from "@/lib/types/character-form"

interface ProgressIndicatorProps {
  currentStep: number
  completedSteps: number[]
  className?: string
}

const stepIcons = {
  user: User,
  image: Image,
  sparkles: Sparkles,
  message: MessageSquare,
}

export function ProgressIndicator({
  currentStep,
  completedSteps,
  className,
}: ProgressIndicatorProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* Desktop Version */}
      <div className="hidden sm:flex items-center justify-between">
        {FORM_STEPS.map((step, index) => {
          const isActive = currentStep === step.id
          const isCompleted = completedSteps.includes(step.id)
          const Icon = stepIcons[step.icon as keyof typeof stepIcons]

          return (
            <React.Fragment key={step.id}>
              {/* Step Circle */}
              <div className="flex flex-col items-center gap-2">
                <motion.div
                  initial={false}
                  animate={{
                    scale: isActive ? 1.1 : 1,
                    backgroundColor: isCompleted
                      ? "hsl(var(--primary))"
                      : isActive
                      ? "hsl(var(--primary))"
                      : "hsl(var(--muted))",
                  }}
                  className={cn(
                    "relative w-12 h-12 rounded-full flex items-center justify-center",
                    "transition-all duration-300",
                    isActive && "ring-4 ring-primary/20"
                  )}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    >
                      <Check className="w-5 h-5 text-primary-foreground" />
                    </motion.div>
                  ) : (
                    <Icon
                      className={cn(
                        "w-5 h-5",
                        isActive
                          ? "text-primary-foreground"
                          : "text-muted-foreground"
                      )}
                    />
                  )}
                </motion.div>

                {/* Step Label */}
                <div className="text-center">
                  <p
                    className={cn(
                      "text-sm font-medium transition-colors",
                      isActive || isCompleted
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {step.title}
                  </p>
                </div>
              </div>

              {/* Connector Line */}
              {index < FORM_STEPS.length - 1 && (
                <div className="flex-1 h-1 mx-4 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{
                      width: isCompleted ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.3 }}
                    className="h-full bg-primary"
                  />
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>

      {/* Mobile Version - Compact */}
      <div className="sm:hidden">
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium">
            {currentStep}단계: {FORM_STEPS.find((s) => s.id === currentStep)?.title}
          </p>
          <p className="text-xs text-muted-foreground">
            {currentStep}/{FORM_STEPS.length}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{
              width: `${(currentStep / FORM_STEPS.length) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full"
          />
        </div>

        {/* Step Dots */}
        <div className="flex justify-between mt-2 px-1">
          {FORM_STEPS.map((step) => {
            const isActive = currentStep === step.id
            const isCompleted = completedSteps.includes(step.id)

            return (
              <motion.div
                key={step.id}
                animate={{
                  scale: isActive ? 1.3 : 1,
                }}
                className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  isCompleted
                    ? "bg-primary"
                    : isActive
                    ? "bg-primary"
                    : "bg-muted-foreground/30"
                )}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
