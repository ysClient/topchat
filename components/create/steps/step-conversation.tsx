"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MessageSquare, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { Textarea } from "@/components/ui/textarea"
import { FormField } from "../form-field"
import { ToneSelector } from "../tone-selector"
import { ExampleDialogueInput } from "../example-dialogue"
import { CharacterFormData } from "@/lib/types/character-form"

interface StepConversationProps {
  data: CharacterFormData
  onChange: (data: Partial<CharacterFormData>) => void
  errors: Partial<Record<keyof CharacterFormData, string>>
  className?: string
}

export function StepConversation({
  data,
  onChange,
  errors,
  className,
}: StepConversationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={cn("space-y-8", className)}
    >
      {/* Starter Message */}
      <FormField
        label="첫 인사 메시지"
        description="대화 시작 시 캐릭터가 보내는 첫 메시지"
        error={errors.starterMessage}
        required
      >
        <Textarea
          value={data.starterMessage}
          onChange={(e) => onChange({ starterMessage: e.target.value })}
          placeholder={`*서류를 검토하다가 인기척에 고개를 든다. 미간을 살짝 찌푸리며 안경을 고쳐 쓴다.*

"오랜만이군. 내 회사에서 일하고 있었을 줄은 몰랐는데."

*그가 당신을 위아래로 훑어보며 차가운 미소를 짓는다.*`}
          className="min-h-[140px] text-base resize-none font-mono text-sm"
          maxLength={500}
        />
        <div className="flex justify-between items-center mt-1">
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <MessageSquare className="w-3 h-3" />
            *동작*으로 행동 묘사, ""로 대사를 구분하세요
          </p>
          <span className="text-xs text-muted-foreground">
            {data.starterMessage.length}/500
          </span>
        </div>
      </FormField>

      {/* Conversation Tone */}
      <FormField
        label="대화 톤"
        description="캐릭터의 전반적인 대화 분위기"
      >
        <ToneSelector
          value={data.tone}
          onChange={(tone) => onChange({ tone })}
        />
      </FormField>

      {/* Speech Style */}
      <FormField
        label="말투 특징"
        description="캐릭터만의 특별한 말투나 버릇 (선택사항)"
      >
        <Textarea
          value={data.speechStyle}
          onChange={(e) => onChange({ speechStyle: e.target.value })}
          placeholder="예: 문장 끝에 '~군'을 붙임, 상대를 '자기'라고 부름, 가끔 영어를 섞어씀"
          className="min-h-[80px] text-base resize-none"
          maxLength={200}
        />
        <div className="flex justify-end mt-1">
          <span className="text-xs text-muted-foreground">
            {data.speechStyle.length}/200
          </span>
        </div>
      </FormField>

      {/* Example Dialogues */}
      <FormField
        label="대화 예시"
        description="캐릭터의 대화 스타일을 보여주는 예시 (선택사항)"
      >
        <ExampleDialogueInput
          value={data.exampleDialogues}
          onChange={(exampleDialogues) => onChange({ exampleDialogues })}
          maxDialogues={5}
        />
      </FormField>

      {/* AI Tip */}
      <div
        className={cn(
          "flex items-start gap-3 p-4 rounded-xl",
          "bg-gradient-to-r from-primary/10 to-purple-500/10",
          "border border-primary/20"
        )}
      >
        <Sparkles className="w-5 h-5 text-primary mt-0.5 shrink-0" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">AI 대화 팁</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• 대화 예시를 추가하면 캐릭터가 더 일관된 말투를 유지합니다</li>
            <li>• 첫 인사는 캐릭터의 성격이 잘 드러나게 작성하세요</li>
            <li>• 행동 묘사와 대사를 적절히 섞으면 몰입감이 올라갑니다</li>
          </ul>
        </div>
      </div>
    </motion.div>
  )
}
