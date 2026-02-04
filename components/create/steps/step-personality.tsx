"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"
import { Textarea } from "@/components/ui/textarea"
import { FormField } from "../form-field"
import { TagInput } from "../tag-input"
import { PersonalitySlider } from "../personality-slider"
import { CharacterFormData } from "@/lib/types/character-form"

interface StepPersonalityProps {
  data: CharacterFormData
  onChange: (data: Partial<CharacterFormData>) => void
  errors: Partial<Record<keyof CharacterFormData, string>>
  className?: string
}

export function StepPersonality({
  data,
  onChange,
  errors,
  className,
}: StepPersonalityProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={cn("space-y-8", className)}
    >
      {/* Long Description / Backstory */}
      <FormField
        label="캐릭터 배경 스토리"
        description="캐릭터의 자세한 배경과 설정을 작성하세요"
        error={errors.longDescription}
        required
      >
        <Textarea
          value={data.longDescription}
          onChange={(e) => onChange({ longDescription: e.target.value })}
          placeholder="대한민국 굴지의 대기업 '제이그룹'의 유일한 후계자. 완벽한 외모, 뛰어난 두뇌, 엄청난 재력까지 모든 것을 갖췄지만 성격만은 최악이라고 불린다..."
          className="min-h-[160px] text-base resize-none"
          maxLength={1000}
        />
        <div className="flex justify-end mt-1">
          <span className="text-xs text-muted-foreground">
            {data.longDescription.length}/1000
          </span>
        </div>
      </FormField>

      {/* Personality Traits */}
      <FormField
        label="성격 특성"
        description="슬라이더를 조절하여 캐릭터의 성격을 설정하세요"
      >
        <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
          <PersonalitySlider
            value={data.personality}
            onChange={(personality) => onChange({ personality })}
          />
        </div>
      </FormField>

      {/* Tags */}
      <FormField
        label="태그"
        description="캐릭터를 설명하는 태그를 추가하세요"
        error={errors.tags as string}
      >
        <TagInput
          value={data.tags}
          onChange={(tags) => onChange({ tags })}
          maxTags={10}
        />
      </FormField>

      {/* Writing Tips */}
      <div
        className={cn(
          "flex items-start gap-3 p-4 rounded-xl",
          "bg-amber-500/10 border border-amber-500/20"
        )}
      >
        <Lightbulb className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">작성 팁</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• 구체적인 성격 묘사가 대화 품질을 높입니다</li>
            <li>• 캐릭터만의 독특한 배경을 넣어보세요</li>
            <li>• 관계 설정 (예: 전 약혼자, 옆집 오빠)을 명확히 해주세요</li>
          </ul>
        </div>
      </div>
    </motion.div>
  )
}
