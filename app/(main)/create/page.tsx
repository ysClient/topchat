"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Save,
  X,
  Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import {
  CharacterFormData,
  DEFAULT_FORM_DATA,
  FORM_STEPS,
} from "@/lib/types/character-form"
import { ProgressIndicator } from "@/components/create/progress-indicator"
import { CharacterPreview } from "@/components/create/character-preview"
import {
  StepBasicInfo,
  StepAppearance,
  StepPersonality,
  StepConversation,
} from "@/components/create/steps"

type FormErrors = Partial<Record<keyof CharacterFormData, string>>

export default function CreateCharacterPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = React.useState(1)
  const [completedSteps, setCompletedSteps] = React.useState<number[]>([])
  const [formData, setFormData] = React.useState<CharacterFormData>(DEFAULT_FORM_DATA)
  const [errors, setErrors] = React.useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [showPreview, setShowPreview] = React.useState(false)

  // Update form data
  const updateFormData = React.useCallback(
    (data: Partial<CharacterFormData>) => {
      setFormData((prev) => ({ ...prev, ...data }))
      // Clear related errors
      const errorKeys = Object.keys(data) as (keyof CharacterFormData)[]
      setErrors((prev) => {
        const newErrors = { ...prev }
        errorKeys.forEach((key) => delete newErrors[key])
        return newErrors
      })
    },
    []
  )

  // Validate step
  const validateStep = React.useCallback(
    (step: number): { isValid: boolean; errorMessages: string[] } => {
      const newErrors: FormErrors = {}
      const errorMessages: string[] = []

      switch (step) {
        case 1:
          if (!formData.name.trim()) {
            newErrors.name = "이름을 입력해주세요"
            errorMessages.push("캐릭터 이름")
          }
          if (!formData.title.trim()) {
            newErrors.title = "제목을 입력해주세요"
            errorMessages.push("작품 제목")
          }
          if (!formData.genre) {
            newErrors.genre = "장르를 선택해주세요"
            errorMessages.push("장르")
          }
          if (!formData.description.trim()) {
            newErrors.description = "한 줄 소개를 입력해주세요"
            errorMessages.push("한 줄 소개")
          }
          break

        case 2:
          if (!formData.thumbnailPreview) {
            newErrors.thumbnailPreview = "썸네일 이미지를 업로드해주세요"
            errorMessages.push("썸네일 이미지")
          }
          break

        case 3:
          if (!formData.longDescription.trim()) {
            newErrors.longDescription = "배경 스토리를 입력해주세요"
            errorMessages.push("캐릭터 배경 스토리")
          }
          break

        case 4:
          if (!formData.starterMessage.trim()) {
            newErrors.starterMessage = "첫 인사 메시지를 입력해주세요"
            errorMessages.push("첫 인사 메시지")
          }
          break
      }

      setErrors(newErrors)
      return {
        isValid: Object.keys(newErrors).length === 0,
        errorMessages
      }
    },
    [formData]
  )

  // Handle next step
  const handleNext = React.useCallback(() => {
    const { isValid, errorMessages } = validateStep(currentStep)

    if (isValid) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps((prev) => [...prev, currentStep])
      }
      if (currentStep < FORM_STEPS.length) {
        setCurrentStep((prev) => prev + 1)
        toast.success("저장되었습니다", {
          description: `${FORM_STEPS[currentStep].title} 단계로 이동합니다`
        })
      }
    } else {
      toast.warning("필수 항목을 입력해주세요", {
        description: errorMessages.join(", ") + "이(가) 비어있습니다"
      })
    }
  }, [currentStep, completedSteps, validateStep])

  // Handle previous step
  const handlePrev = React.useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }, [currentStep])

  // Handle submit
  const handleSubmit = React.useCallback(async () => {
    const { isValid, errorMessages } = validateStep(currentStep)

    if (!isValid) {
      toast.warning("필수 항목을 입력해주세요", {
        description: errorMessages.join(", ") + "이(가) 비어있습니다"
      })
      return
    }

    setIsSubmitting(true)

    const loadingToast = toast.loading("캐릭터를 생성하고 있습니다...", {
      description: "잠시만 기다려주세요"
    })

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mark final step as complete
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps((prev) => [...prev, currentStep])
      }

      toast.dismiss(loadingToast)
      toast.success("캐릭터가 생성되었습니다!", {
        description: `${formData.name}와(과) 대화를 시작해보세요`
      })

      // Redirect to profile or character page
      setTimeout(() => {
        router.push("/profile")
      }, 1000)
    } catch (error) {
      console.error("Failed to create character:", error)
      toast.dismiss(loadingToast)
      toast.warning("캐릭터 생성에 실패했습니다", {
        description: "잠시 후 다시 시도해주세요"
      })
    } finally {
      setIsSubmitting(false)
    }
  }, [currentStep, completedSteps, validateStep, router, formData.name])

  // Handle cancel
  const handleCancel = React.useCallback(() => {
    if (
      formData.name ||
      formData.title ||
      formData.thumbnailPreview
    ) {
      if (
        window.confirm(
          "작성 중인 내용이 있습니다. 정말 나가시겠습니까?"
        )
      ) {
        router.back()
      }
    } else {
      router.back()
    }
  }, [formData, router])

  // Render step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepBasicInfo
            data={formData}
            onChange={updateFormData}
            errors={errors}
          />
        )
      case 2:
        return (
          <StepAppearance
            data={formData}
            onChange={updateFormData}
            errors={errors}
          />
        )
      case 3:
        return (
          <StepPersonality
            data={formData}
            onChange={updateFormData}
            errors={errors}
          />
        )
      case 4:
        return (
          <StepConversation
            data={formData}
            onChange={updateFormData}
            errors={errors}
          />
        )
      default:
        return null
    }
  }

  const isLastStep = currentStep === FORM_STEPS.length

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header
        className={cn(
          "sticky top-0 z-40 w-full",
          "bg-background/80 backdrop-blur-xl",
          "border-b border-border/50"
        )}
      >
        <div className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Left: Back/Cancel */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCancel}
            className="gap-2"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">취소</span>
          </Button>

          {/* Center: Title */}
          <div className="flex items-center">
            <h1 className="font-bold text-lg">캐릭터 만들기</h1>
          </div>

          {/* Right: Preview Toggle (Mobile) */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowPreview((prev) => !prev)}
            className="lg:hidden"
          >
            {showPreview ? "편집" : "미리보기"}
          </Button>

          {/* Right: Placeholder (Desktop) */}
          <div className="hidden lg:block w-20" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-6xl mx-auto px-4 py-6 pb-40 md:pb-32">
        {/* Progress Indicator */}
        <ProgressIndicator
          currentStep={currentStep}
          completedSteps={completedSteps}
          className="mb-8"
        />

        {/* Content Grid */}
        <div className="grid lg:grid-cols-[1fr,340px] gap-8">
          {/* Form Section */}
          <div
            className={cn(
              "min-w-0",
              showPreview && "hidden lg:block"
            )}
          >
            {/* Step Header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold">
                {FORM_STEPS[currentStep - 1].title}
              </h2>
              <p className="text-muted-foreground mt-1">
                {FORM_STEPS[currentStep - 1].description}
              </p>
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              <div key={currentStep}>{renderStepContent()}</div>
            </AnimatePresence>
          </div>

          {/* Preview Section (Desktop) */}
          <div className="hidden lg:block">
            <CharacterPreview data={formData} />
          </div>

          {/* Preview Section (Mobile) */}
          {showPreview && (
            <div className="lg:hidden">
              <CharacterPreview data={formData} />
            </div>
          )}
        </div>
      </main>

      {/* Bottom Navigation */}
      <div
        className={cn(
          "fixed left-0 right-0 z-40",
          "bg-background/80 backdrop-blur-xl",
          "border-t border-border/50",
          // 모바일: 바텀앱바 위에 위치, 데스크탑: 하단 고정
          "bottom-[calc(64px+env(safe-area-inset-bottom))] md:bottom-0",
          "md:pb-[env(safe-area-inset-bottom)]"
        )}
      >
        <div className="container max-w-6xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Previous Button */}
            <Button
              variant="outline"
              size="lg"
              onClick={handlePrev}
              disabled={currentStep === 1 || isSubmitting}
              className="gap-2 min-w-[100px]"
            >
              <ArrowLeft className="w-4 h-4" />
              이전
            </Button>

            {/* Step Counter (Mobile) */}
            <div className="flex-1 text-center sm:hidden">
              <span className="text-sm text-muted-foreground">
                {currentStep} / {FORM_STEPS.length}
              </span>
            </div>

            {/* Next/Submit Button */}
            {isLastStep ? (
              <Button
                size="lg"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={cn(
                  "gap-2 min-w-[140px]",
                  "bg-gradient-to-r from-primary to-primary/80",
                  "hover:from-primary/90 hover:to-primary/70"
                )}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    생성 중...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    캐릭터 생성
                  </>
                )}
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={handleNext}
                disabled={isSubmitting}
                className="gap-2 min-w-[100px]"
              >
                다음
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
