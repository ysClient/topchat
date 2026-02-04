"use client"

import { useState, useEffect, useMemo } from "react"
import { searchCharacters, getRecommendedTags, getCharactersByTag } from "@/lib/api/characters"
import { Character, characters } from "@/lib/characters"
import { SearchBar } from "@/components/explore/search-bar"
import { GenreSection } from "@/components/explore/genre-section"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CharacterCard } from "@/components/character-card"
import { Loader2, Hash, Frown, ChevronRight } from "lucide-react"
import Link from "next/link"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"

export default function ExplorePage() {
  const [query, setQuery] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [searchResults, setSearchResults] = useState<Character[]>([])
  
  // Section Data (Mocked for demo)
  const newCharacters = useMemo(() => characters.slice(0, 4), []);
  const romanceCharacters = useMemo(() => characters.filter(c => c.tags.includes("로맨스") || c.title.includes("로맨스")), []);
  const fantasyCharacters = useMemo(() => characters.filter(c => c.tags.includes("판타지") || c.title.includes("판타지") || c.tags.includes("마법사")), []);
  const tags = getRecommendedTags();

  // Search Logic with Debounce could be added, but simple effect for now
  useEffect(() => {
    const performSearch = async () => {
        if (!query.trim()) {
            setSearchResults([])
            return
        }
        setIsLoading(true)
        try {
            const results = await searchCharacters(query)
            setSearchResults(results)
        } finally {
            setIsLoading(false)
        }
    }

    const timer = setTimeout(performSearch, 300)
    return () => clearTimeout(timer)
  }, [query])

  return (
    <div className="flex flex-col h-full bg-background container mx-auto">
      {/* Sticky Header with Search */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b px-4 md:px-6 py-3 space-y-3">
        <h1 className="text-lg md:text-xl lg:text-2xl font-bold px-1">탐색</h1>
        <SearchBar value={query} onChange={setQuery} />

        {/* Quick Tags - Only show when not searching */}
        {!query && (
            <div className="flex flex-wrap gap-1.5 md:gap-2">
                {tags.map(tag => (
                    <Badge
                        key={tag}
                        variant="secondary"
                        className="cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors py-1 md:py-1.5 px-2 md:px-3 font-normal text-xs md:text-sm"
                        onClick={() => setQuery(tag)}
                    >
                        <Hash className="w-3 h-3 mr-1 opacity-50" />
                        {tag}
                    </Badge>
                ))}
            </div>
        )}
      </div>

        <div className="flex flex-col pb-20 pt-2">
            
            {/* Search Results View */}
            {query ? (
                <div className="p-4 md:p-6 lg:p-8">
                    {isLoading ? (
                         <div className="flex flex-col items-center justify-center py-16 md:py-20 text-muted-foreground gap-2">
                            <Loader2 className="h-6 w-6 md:h-8 md:w-8 animate-spin" />
                            <span className="text-xs md:text-sm">검색중...</span>
                         </div>
                    ) : searchResults.length > 0 ? (
                        <div className="space-y-3 md:space-y-4">
                            <p className="text-xs md:text-sm text-muted-foreground font-medium">
                                '{query}' 검색 결과 <span className="text-foreground">{searchResults.length}</span>건
                            </p>
                            <div className="grid grid-cols-2 gap-3 md:gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                                {searchResults.map(char => (
                                    <CharacterCard key={char.id} character={char} />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-16 md:py-20 text-muted-foreground gap-3 md:gap-4">
                            <div className="h-14 w-14 md:h-16 md:w-16 rounded-full bg-muted flex items-center justify-center">
                                <Frown className="h-7 w-7 md:h-8 md:w-8 opacity-50" />
                            </div>
                            <div className="text-center">
                                <p className="font-medium text-sm md:text-base">검색 결과가 없습니다</p>
                                <p className="text-[11px] md:text-xs mt-1 text-muted-foreground/70">다른 키워드로 검색해보세요</p>
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                /* Default Discovery View */
                <div className="flex flex-col gap-2">
                    <GenreSection 
                        title="새로 나온 캐릭터 ✨" 
                        subtitle="방금 막 데뷔한 신입 캐릭터들을 만나보세요" 
                        characters={newCharacters} 
                    />
                    
                    <GenreSection 
                        title="달달한 로맨스 💕" 
                        subtitle="설렘이 필요할 땐 이 캐릭터들과" 
                        characters={romanceCharacters} 
                    />

                    <GenreSection 
                        title="판타지 세계로 🧙‍♂️" 
                        subtitle="현실을 잊게 만드는 마법 같은 대화" 
                        characters={fantasyCharacters} 
                    />

                    {/* Banner or Ad Placeholder */}
                    <div className="mx-4 md:mx-6 my-4 w-full max-w-full">
                        <Link href="/create" className="">
                            <div className="rounded-2xl bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 border border-primary/10 flex items-center justify-center relative overflow-hidden group cursor-pointer p-5 md:p-8">
                                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="text-center z-10">
                                    <p className="font-bold text-sm md:text-lg bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-blue-500">
                                        나만의 캐릭터 만들기
                                    </p>
                                    <p className="text-[10px] md:text-xs text-muted-foreground mt-1">
                                        원하는 설정을 입력하고 바로 대화를 시작하세요
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* 에디터 추천 픽 - Carousel */}
                    <section className="space-y-3 py-4">
                        <div className="flex items-center justify-between px-4 md:px-6">
                            <div>
                                <h2 className="text-lg font-bold tracking-tight">에디터 추천 픽 🌟</h2>
                            </div>
                            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-primary gap-0.5">
                                더보기 <ChevronRight className="w-3 h-3" />
                            </Button>
                        </div>

                        <div className="px-4 md:px-6">
                            <Carousel
                                opts={{
                                    align: "start",
                                    loop: false,
                                }}
                                className="w-full"
                            >
                                <CarouselContent className="-ml-3">
                                    {[...characters].reverse().map((char) => (
                                        <CarouselItem key={char.id} className="pl-3 basis-[140px] md:basis-[180px]">
                                            <CharacterCard character={char} />
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <CarouselPrevious className="hidden md:flex -left-3" />
                                <CarouselNext className="hidden md:flex -right-3" />
                            </Carousel>
                        </div>
                    </section>
                </div>
            )}
        </div>
    </div>
  )
}
