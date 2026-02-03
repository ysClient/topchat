import { Character } from "@/lib/characters"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ArrowUp, Minus, ArrowDown, MessageCircle } from "lucide-react"
import Link from "next/link"

interface RankingListItemProps {
  character: Character
  rank: number
}

export function RankingListItem({ character, rank }: RankingListItemProps) {
  // Random rank change simulation
  const change = rank % 3 === 0 ? "up" : rank % 3 === 1 ? "down" : "same";

  return (
    <Link 
      href={`/character/${character.id}`}
      className="flex items-center gap-4 p-4 rounded-xl bg-card hover:bg-accent/50 transition-colors border border-transparent hover:border-border"
    >
      {/* Rank Number */}
      <div className="flex flex-col items-center justify-center w-8 gap-1">
        <span className="font-bold text-lg text-muted-foreground">{rank}</span>
        {change === "up" && <ArrowUp className="w-3 h-3 text-red-500" />}
        {change === "down" && <ArrowDown className="w-3 h-3 text-blue-500" />}
        {change === "same" && <Minus className="w-3 h-3 text-muted-foreground" />}
      </div>

      {/* Avatar */}
      <Avatar className="h-12 w-12 border">
        <AvatarImage src={`/avatars/${character.avatar}.png`} />
        <AvatarFallback>{character.name[0]}</AvatarFallback>
      </Avatar>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
             <h4 className="font-semibold truncate">{character.name}</h4>
             <span className="text-xs text-muted-foreground truncate hidden sm:inline-block">• {character.title}</span>
        </div>
        <div className="flex items-center gap-2">
            <div className="flex flex-wrap gap-1">
                {character.tags.slice(0, 2).map(tag => (
                    <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 h-5 font-normal">
                        #{tag}
                    </Badge>
                ))}
            </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-col items-end gap-1 text-right">
         <div className="flex items-center gap-1 text-sm font-medium">
            <MessageCircle className="w-3.5 h-3.5 text-muted-foreground" />
            {new Intl.NumberFormat('ko-KR', { notation: "compact" }).format(character.views)}
         </div>
         {/* Score (Mock) */}
         <div className="text-[10px] text-muted-foreground">
            활동 지수 {Math.floor(character.views * 1.5).toLocaleString()}
         </div>
      </div>
    </Link>
  )
}
