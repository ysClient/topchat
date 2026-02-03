"use client"

import { useState, useMemo } from "react"
import { characters } from "@/lib/characters"
import { CharacterCard } from "@/components/character-card"
import { CategoryFilter } from "@/components/category-filter"
import { HeroBanner } from "@/components/hero-banner"
import { Button } from "@/components/ui/button"
import { Sparkles, TrendingUp } from "lucide-react"

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("전체")

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    characters.forEach(char => {
      char.tags.forEach(tag => tags.add(tag))
      const genre = char.title.match(/\[(.*?)\]/)?.[1]
      if (genre) tags.add(genre)
    })
    return Array.from(tags).sort()
  }, [])

  const filteredCharacters = useMemo(() => {
    if (activeCategory === "전체") return characters
    return characters.filter(char => {
      const genre = char.title.match(/\[(.*?)\]/)?.[1]
      return char.tags.includes(activeCategory) || genre === activeCategory
    })
  }, [activeCategory])

  return (
    <div className="flex flex-col min-h-full pb-20">
        
        {/* Hero Banner Section */}
        <div className="pt-6">
            <HeroBanner />
        </div>

        {/* Sticky Category Filter */}
        <div className="transform translate-y-[-1px] sticky top-0 z-20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-y shadow-sm">
            <CategoryFilter 
            categories={allTags}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
            className="px-4 md:px-6 lg:px-8 border-none"
            />
        </div>

        <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8">
            {/* Header / Sort Options */}
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
                    {activeCategory === "전체" ? "추천 캐릭터" : `#${activeCategory}`}
                    <span className="text-sm font-normal text-muted-foreground ml-2">
                    {filteredCharacters.length}명
                    </span>
                </h2>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="h-8 gap-1 rounded-full text-xs font-medium">
                    <Sparkles className="h-3.5 w-3.5 text-yellow-500" />
                    인기순
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 gap-1 rounded-full text-xs font-medium text-muted-foreground">
                    <TrendingUp className="h-3.5 w-3.5" />
                    최신순
                    </Button>
                </div>
            </div>

            {/* Grid Layout */}
            {filteredCharacters.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                {filteredCharacters.map((char) => (
                    <CharacterCard key={char.id} character={char} />
                ))}
                </div>
            ) : (
                <div className="py-20 text-center text-muted-foreground">
                해당 카테고리의 캐릭터가 없습니다.
                </div>
            )}
            
            {/* Footer Placeholder */}
            <div className="mt-8 flex flex-col items-center gap-2 py-8 text-center text-muted-foreground/50">
                <span className="text-xs">모든 캐릭터를 불러왔습니다</span>
            </div>
        </div>
    </div>
  );
}
