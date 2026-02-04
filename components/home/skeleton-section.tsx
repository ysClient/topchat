"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

// 캐릭터 카드 스켈레톤
function CharacterCardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      {/* 썸네일 이미지 스켈레톤 (3:4 비율) */}
      <Skeleton className="aspect-[3/4] w-full rounded-xl" />

      {/* 콘텐츠 영역 */}
      <div className="flex flex-col gap-2 px-1">
        {/* 제목 */}
        <Skeleton className="h-4 w-3/4" />
        {/* 이름 */}
        <Skeleton className="h-3.5 w-1/2" />
        {/* 태그들 */}
        <div className="flex gap-1.5 mt-1">
          <Skeleton className="h-5 w-12 rounded-full" />
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="h-5 w-10 rounded-full" />
        </div>
      </div>
    </div>
  )
}

// 작은 캐릭터 카드 스켈레톤 (사이드바/리스트용)
function CharacterCardSmallSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
      <Skeleton className="h-12 w-12 rounded-full flex-shrink-0" />
      <div className="flex flex-col gap-1.5 flex-1">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-3 w-32" />
      </div>
    </div>
  )
}

// 큰 피처드 카드 스켈레톤
function FeaturedCardSkeleton() {
  return (
    <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden">
      <Skeleton className="absolute inset-0" />
      {/* 오버레이 콘텐츠 */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <Skeleton className="h-6 w-1/3 mb-2" />
        <Skeleton className="h-4 w-2/3 mb-3" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-8 w-8 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

// 메인 스켈레톤 섹션
export function SkeletonSection() {
  return (
    <section className="py-12 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* 섹션 헤더 스켈레톤 */}
 

        {/* 피처드 카드 */}
        {/* <div className="mb-10">
          <FeaturedCardSkeleton />
        </div> */}

        {/* 섹션 헤더 */}
        <div className="flex items-center justify-between mb-6">
          <Skeleton className="h-6 w-32" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-16 rounded-full" />
            <Skeleton className="h-8 w-16 rounded-full" />
            <Skeleton className="h-8 w-16 rounded-full" />
          </div>
        </div>

        {/* 캐릭터 카드 그리드 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 md:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <CharacterCardSkeleton key={i} />
          ))}
        </div>

        {/* 작은 카드 리스트 */}
        <div className="mt-10">
          <Skeleton className="h-6 w-28 mb-4" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <CharacterCardSmallSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// 개별 스켈레톤 컴포넌트들도 export
export { CharacterCardSkeleton, CharacterCardSmallSkeleton, FeaturedCardSkeleton }
