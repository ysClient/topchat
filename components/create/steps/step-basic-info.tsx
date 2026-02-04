"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FormField } from "../form-field"
import { GenreSelector } from "../genre-selector"
import { CharacterFormData } from "@/lib/types/character-form"

interface StepBasicInfoProps {
  data: CharacterFormData
  onChange: (data: Partial<CharacterFormData>) => void
  errors: Partial<Record<keyof CharacterFormData, string>>
  className?: string
}

export function StepBasicInfo({
  data,
  onChange,
  errors,
  className,
}: StepBasicInfoProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={cn("space-y-6", className)}
    >
      {/* Name Field */}
      <FormField
        label="캐릭터 이름"
        description="캐릭터의 이름을 입력하세요 (예: 강태무, 루시엘)"
        error={errors.name}
        required
      >
        <Input
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="이름 입력..."
          className="h-12 text-base"
          maxLength={20}
        />
      </FormField>

      {/* Title Field */}
      <FormField
        label="작품 제목"
        description="캐릭터가 등장하는 작품의 제목 (예: 당신의 전 약혼자)"
        error={errors.title}
        required
      >
        <Input
          value={data.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="작품 제목 입력..."
          className="h-12 text-base"
          maxLength={30}
        />
      </FormField>

      {/* Genre Field */}
      <FormField
        label="장르"
        description="캐릭터에 맞는 장르를 선택하세요"
        error={errors.genre}
        required
      >
        <GenreSelector
          value={data.genre}
          onChange={(genre) => onChange({ genre })}
        />
      </FormField>

      {/* Short Description */}
      <FormField
        label="한 줄 소개"
        description="캐릭터를 간단히 소개하는 문장 (목록에 표시됩니다)"
        error={errors.description}
        required
      >
        <Textarea
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="차가운 재벌 3세. 하지만 내 여자에게는 따뜻하겠지?"
          className="min-h-[80px] text-base resize-none"
          maxLength={100}
        />
        <div className="flex justify-end mt-1">
          <span className="text-xs text-muted-foreground">
            {data.description.length}/100
          </span>
        </div>
      </FormField>
    </motion.div>
  )
}
