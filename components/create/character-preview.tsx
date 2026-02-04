"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Eye, Users, MessageCircle, Hash } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { CharacterFormData } from "@/lib/types/character-form"

interface CharacterPreviewProps {
  data: CharacterFormData
  className?: string
}

export function CharacterPreview({ data, className }: CharacterPreviewProps) {
  const hasBasicInfo = data.name && data.title && data.genre
  const hasImage = data.thumbnailPreview

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "sticky top-4 p-5 rounded-2xl",
        "bg-gradient-to-b from-muted/50 to-muted/30",
        "border border-border/50",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-4">
        <Eye className="w-4 h-4 text-muted-foreground" />
        <h3 className="text-sm font-medium text-muted-foreground">미리보기</h3>
      </div>

      {/* Preview Card */}
      <div
        className={cn(
          "relative overflow-hidden rounded-xl",
          "bg-card border border-border/50",
          "shadow-lg"
        )}
      >
        {/* Background */}
        <div className="relative h-32 bg-gradient-to-br from-primary/20 to-primary/5">
          {data.backgroundPreview && (
            <img
              src={data.backgroundPreview}
              alt="Background"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        </div>

        {/* Content */}
        <div className="relative px-4 pb-4 -mt-10">
          {/* Thumbnail */}
          <Avatar className="w-20 h-20 border-4 border-card shadow-lg">
            {hasImage ? (
              <AvatarImage src={data.thumbnailPreview} />
            ) : null}
            <AvatarFallback className="text-2xl bg-muted">
              {data.name ? data.name[0] : "?"}
            </AvatarFallback>
          </Avatar>

          {/* Info */}
          <div className="mt-3 space-y-2">
            {/* Name & Genre */}
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-lg">
                {data.name || "캐릭터 이름"}
              </h4>
              {data.genre && (
                <Badge variant="secondary" className="text-xs">
                  {data.genre}
                </Badge>
              )}
            </div>

            {/* Title */}
            <p className="text-sm text-muted-foreground">
              {data.title
                ? `[${data.genre || "장르"}] ${data.title}`
                : "[장르] 작품 제목"}
            </p>

            {/* Description */}
            <p className="text-sm line-clamp-2">
              {data.description || "한 줄 소개가 여기에 표시됩니다..."}
            </p>

            {/* Tags */}
            {data.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {data.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-0.5 px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary"
                  >
                    <Hash className="w-2.5 h-2.5" />
                    {tag}
                  </span>
                ))}
                {data.tags.length > 4 && (
                  <span className="text-xs text-muted-foreground">
                    +{data.tags.length - 4}
                  </span>
                )}
              </div>
            )}

            {/* Mock Stats */}
            <div className="flex items-center gap-4 pt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />0 대화
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-3.5 h-3.5" />
                방금 전
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Completion Status */}
      <div className="mt-4 space-y-2">
        <p className="text-xs font-medium text-muted-foreground">완성도</p>
        <div className="space-y-1.5">
          <StatusItem label="기본 정보" completed={hasBasicInfo} />
          <StatusItem label="썸네일 이미지" completed={!!hasImage} />
          <StatusItem label="배경 스토리" completed={!!data.longDescription} />
          <StatusItem label="첫 인사 메시지" completed={!!data.starterMessage} />
        </div>
      </div>
    </motion.div>
  )
}

function StatusItem({
  label,
  completed,
}: {
  label: string
  completed: boolean
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <div
        className={cn(
          "w-3 h-3 rounded-full border-2 transition-colors",
          completed
            ? "bg-green-500 border-green-500"
            : "bg-transparent border-muted-foreground/30"
        )}
      />
      <span
        className={cn(
          completed ? "text-foreground" : "text-muted-foreground"
        )}
      >
        {label}
      </span>
    </div>
  )
}
