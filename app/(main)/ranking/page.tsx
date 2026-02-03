"use client"

import { useState, useEffect } from "react"
import { getRanking, RankingFilter } from "@/lib/api/characters"
import { Character } from "@/lib/characters"
import { RankingPodium } from "@/components/ranking/ranking-podium"
import { RankingListItem } from "@/components/ranking/ranking-list-item"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2 } from "lucide-react"

export default function RankingPage() {
  const [loading, setLoading] = useState(true)
  const [rankingData, setRankingData] = useState<Character[]>([])
  const [period, setPeriod] = useState<RankingFilter['period']>('realtime')
  const [genre, setGenre] = useState("all")

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const data = await getRanking({ period, category: genre })
        setRankingData(data)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [period, genre])

  return (
    <div className="flex flex-col h-full">
      {/* Header & Filter */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b p-4 space-y-4">
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">명예의 전당</h1>
            <div className="text-xs text-muted-foreground">
                매일 00:00 업데이트
            </div>
        </div>
        
        <div className="flex items-center gap-2">
            <Tabs defaultValue="realtime" className="w-full" onValueChange={(v) => setPeriod(v as any)}>
                <TabsList className="grid w-full max-w-[300px] grid-cols-3">
                    <TabsTrigger value="realtime">실시간</TabsTrigger>
                    <TabsTrigger value="weekly">주간</TabsTrigger>
                    <TabsTrigger value="monthly">월간</TabsTrigger>
                </TabsList>
            </Tabs>

            <Select value={genre} onValueChange={setGenre}>
                <SelectTrigger className="w-[120px] ml-auto">
                    <SelectValue placeholder="장르" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">모든 장르</SelectItem>
                    <SelectItem value="romance">로맨스</SelectItem>
                    <SelectItem value="fantasy">판타지</SelectItem>
                    <SelectItem value="thriller">스릴러</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1">
        {loading ? (
           <div className="flex h-[50vh] items-center justify-center">
             <Loader2 className="h-8 w-8 animate-spin text-primary" />
           </div>
        ) : (
            <div className="flex flex-col pb-20">
                {/* Top 3 Podium */}
                <div className="bg-gradient-to-b from-muted/50 to-background">
                     <RankingPodium topThree={rankingData.slice(0, 3)} />
                </div>

                {/* Rank 4~ */}
                <div className="px-4 md:px-6 lg:px-8 -mt-4 bg-background pt-4 rounded-t-3xl border-t shadow-[0_-4px_10px_-4px_rgba(0,0,0,0.1)]">
                    <div className="flex flex-col gap-2 max-w-3xl mx-auto">
                        {rankingData.slice(3).map((char, idx) => (
                            <RankingListItem key={char.id} character={char} rank={idx + 4} />
                        ))}
                        {rankingData.length <= 3 && (
                            <div className="py-10 text-center text-muted-foreground text-sm">
                                4위부터의 데이터가 집계되지 않았습니다.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        )}
      </ScrollArea>
    </div>
  )
}
