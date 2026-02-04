"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Info } from "lucide-react"
import { cn } from "@/lib/utils"
import { ImageUpload } from "../image-upload"
import { FormField } from "../form-field"
import { CharacterFormData } from "@/lib/types/character-form"

interface StepAppearanceProps {
  data: CharacterFormData
  onChange: (data: Partial<CharacterFormData>) => void
  errors: Partial<Record<keyof CharacterFormData, string>>
  className?: string
}

export function StepAppearance({
  data,
  onChange,
  errors,
  className,
}: StepAppearanceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className={cn("space-y-8", className)}
    >
      {/* Thumbnail Image */}
      <FormField
        label="썸네일 이미지"
        description="캐릭터 카드와 프로필에 표시될 세로형 이미지"
        error={errors.thumbnailPreview}
        required
      >
        <div className="flex flex-col items-center gap-4">
          <ImageUpload
            value={data.thumbnailPreview}
            onChange={(file, preview) =>
              onChange({ thumbnailFile: file, thumbnailPreview: preview })
            }
            variant="avatar"
          />
          <p className="text-xs text-muted-foreground text-center">
            권장: 600x800px (3:4 비율), 최대 5MB
          </p>
        </div>
      </FormField>

      {/* Background Image */}
      <FormField
        label="배경 이미지"
        description="캐릭터 상세 페이지에 표시될 배경 (선택사항)"
        error={errors.backgroundPreview}
      >
        <ImageUpload
          value={data.backgroundPreview}
          onChange={(file, preview) =>
            onChange({ backgroundFile: file, backgroundPreview: preview })
          }
          variant="background"
        />
        <p className="text-xs text-muted-foreground text-center mt-2">
          권장: 1920x1080px, 최대 10MB
        </p>
      </FormField>

      {/* Tips */}
      <div
        className={cn(
          "flex items-start gap-3 p-4 rounded-xl",
          "bg-primary/5 border border-primary/20"
        )}
      >
        <Info className="w-5 h-5 text-primary mt-0.5 shrink-0" />
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">이미지 팁</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• 고화질 이미지일수록 더 좋은 인상을 줍니다</li>
            <li>• 캐릭터의 분위기와 어울리는 이미지를 선택하세요</li>
            <li>• AI 생성 이미지도 사용 가능합니다</li>
          </ul>
        </div>
      </div>
    </motion.div>
  )
}
