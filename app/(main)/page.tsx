"use client"

import {
  CinematicHero,
  TrendingSection,
  GenreShowcase,
  AllCharacters,
  CTASection,
  SkeletonSection,
} from "@/components/home"

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Cinematic Full-Screen Hero */}
      <CinematicHero />

      {/* Trending Characters - Bento Grid */}
      <TrendingSection />

      {/* Genre Cards with 3D Effect */}
      <GenreShowcase />

      {/* All Characters Grid */}
      <AllCharacters />

      {/* Skeleton Section (API 로딩 데모) */}
      <SkeletonSection />

      {/* Create Character CTA */}
      <CTASection />

      {/* Footer Spacer for Mobile */}
      <div className="h-20 md:h-0" />
    </div>
  )
}
