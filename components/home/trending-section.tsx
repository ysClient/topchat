"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronRight, ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { characters } from "@/lib/characters"
import { CharacterCard } from "@/components/character-card"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function TrendingSection() {
  const trendingChars = [...characters].sort((a, b) => b.views - a.views)

  return (
    <section className="py-8 px-4">
      <div className="container max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">🔥 지금 인기</h2>
          <Link
            href="/ranking"
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            전체보기
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Character Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {trendingChars.map((char) => (
              <CarouselItem key={char.id} className="pl-4 basis-1/2 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6">
                <CharacterCard character={char} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex -left-4 h-10 w-10 border-border bg-background/80 backdrop-blur-sm" />
          <CarouselNext className="hidden sm:flex -right-4 h-10 w-10 border-border bg-background/80 backdrop-blur-sm" />
        </Carousel>
      </div>
    </section>
  )
}
