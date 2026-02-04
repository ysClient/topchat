"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { characters } from "@/lib/characters"
import { CharacterCard } from "@/components/character-card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const genres = [
  { name: "로맨스", emoji: "💕" },
  { name: "판타지", emoji: "✨" },
  { name: "일상", emoji: "☀️" },
  { name: "스릴러", emoji: "🔪" },
  { name: "로판", emoji: "👑" },
  { name: "BL", emoji: "👬" },
]

export function GenreShowcase() {
  const [activeGenre, setActiveGenre] = React.useState(genres[0].name)

  // Filter characters by selected genre
  const filteredCharacters = React.useMemo(() => {
    return characters.filter((char) => {
      const charGenre = char.title.match(/\[(.*?)\]/)?.[1]
      return charGenre === activeGenre || char.tags.some((t) => t.includes(activeGenre))
    })
  }, [activeGenre])

  // If no characters found, show all
  const displayCharacters = filteredCharacters.length > 0 ? filteredCharacters : characters

  return (
    <section className="py-8 px-4">
      <div className="container max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold">장르별 추천</h2>
          <Link
            href="/explore"
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            전체보기
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Genre Tabs - Wrap on mobile */}
        <div className="flex flex-wrap gap-2 mb-6">
          {genres.map((genre) => (
            <button
              key={genre.name}
              onClick={() => setActiveGenre(genre.name)}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition-all",
                activeGenre === genre.name
                  ? "bg-foreground text-background"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <span>{genre.emoji}</span>
              <span>{genre.name}</span>
            </button>
          ))}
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
            {displayCharacters.map((char) => (
              <CarouselItem key={char.id} className="pl-4 basis-1/2 sm:basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6">
                <CharacterCard character={char} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex -left-4 h-10 w-10 border-border bg-background/80 backdrop-blur-sm" />
          <CarouselNext className="hidden sm:flex -right-4 h-10 w-10 border-border bg-background/80 backdrop-blur-sm" />
        </Carousel>

        {/* Empty State */}
        {filteredCharacters.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            해당 장르의 캐릭터가 없습니다
          </div>
        )}
      </div>
    </section>
  )
}
