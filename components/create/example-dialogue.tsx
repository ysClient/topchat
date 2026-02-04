"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Trash2, User, Bot, GripVertical } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ExampleDialogue } from "@/lib/types/character-form"

interface ExampleDialogueInputProps {
  value: ExampleDialogue[]
  onChange: (dialogues: ExampleDialogue[]) => void
  maxDialogues?: number
  className?: string
  disabled?: boolean
}

export function ExampleDialogueInput({
  value,
  onChange,
  maxDialogues = 5,
  className,
  disabled = false,
}: ExampleDialogueInputProps) {
  const addDialogue = React.useCallback(() => {
    if (value.length >= maxDialogues) return

    const newDialogue: ExampleDialogue = {
      id: crypto.randomUUID(),
      userMessage: "",
      characterResponse: "",
    }
    onChange([...value, newDialogue])
  }, [value, onChange, maxDialogues])

  const updateDialogue = React.useCallback(
    (id: string, field: "userMessage" | "characterResponse", text: string) => {
      onChange(
        value.map((d) =>
          d.id === id ? { ...d, [field]: text } : d
        )
      )
    },
    [value, onChange]
  )

  const removeDialogue = React.useCallback(
    (id: string) => {
      onChange(value.filter((d) => d.id !== id))
    },
    [value, onChange]
  )

  return (
    <div className={cn("space-y-4", className)}>
      {/* Dialogues */}
      <AnimatePresence initial={false}>
        {value.map((dialogue, index) => (
          <motion.div
            key={dialogue.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div
              className={cn(
                "relative p-4 rounded-xl border border-border/50 bg-muted/20",
                "space-y-3"
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <GripVertical className="w-4 h-4" />
                  <span>대화 예시 {index + 1}</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => removeDialogue(dialogue.id)}
                  disabled={disabled}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {/* User Message */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <User className="w-3.5 h-3.5" />
                  유저 메시지
                </label>
                <Textarea
                  value={dialogue.userMessage}
                  onChange={(e) =>
                    updateDialogue(dialogue.id, "userMessage", e.target.value)
                  }
                  placeholder="유저가 보낼 메시지 예시..."
                  className="min-h-[60px] text-sm resize-none"
                  disabled={disabled}
                />
              </div>

              {/* Character Response */}
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Bot className="w-3.5 h-3.5" />
                  캐릭터 응답
                </label>
                <Textarea
                  value={dialogue.characterResponse}
                  onChange={(e) =>
                    updateDialogue(
                      dialogue.id,
                      "characterResponse",
                      e.target.value
                    )
                  }
                  placeholder="캐릭터의 응답 예시..."
                  className="min-h-[80px] text-sm resize-none"
                  disabled={disabled}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Add Button */}
      {value.length < maxDialogues && (
        <Button
          type="button"
          variant="outline"
          onClick={addDialogue}
          disabled={disabled}
          className={cn(
            "w-full h-12 border-dashed border-2",
            "hover:border-primary/50 hover:bg-primary/5"
          )}
        >
          <Plus className="w-4 h-4 mr-2" />
          대화 예시 추가
        </Button>
      )}

      {/* Helper Text */}
      <p className="text-xs text-muted-foreground text-center">
        {value.length}/{maxDialogues}개의 대화 예시
      </p>
    </div>
  )
}
