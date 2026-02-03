import { Character } from "@/lib/characters"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Crown } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface RankingPodiumProps {
  topThree: Character[]
}

export function RankingPodium({ topThree }: RankingPodiumProps) {
  // Ensure we have 3 slots even if data is missing
  const [first, second, third] = [topThree[0], topThree[1], topThree[2]];

  const PodiumItem = ({ character, rank, className }: { character?: Character, rank: number, className?: string }) => {
    if (!character) return <div className="w-1/3"></div>;

    const isFirst = rank === 1;
    const medalColor = isFirst ? "text-yellow-500" : rank === 2 ? "text-gray-400" : "text-amber-700";
    const bgColor = isFirst ? "bg-yellow-500/10 border-yellow-500/50" : rank === 2 ? "bg-gray-400/10 border-gray-400/50" : "bg-amber-700/10 border-amber-700/50";
    const heightClass = isFirst ? "h-48" : rank === 2 ? "h-40" : "h-36";

    return (
      <Link href={`/character/${character.id}`} className={cn("flex flex-col items-center group w-1/3 relative", className)}>
         {/* Crown for 1st */}
         {isFirst && (
            <div className="absolute -top-10 animate-bounce">
                <Crown className="w-8 h-8 text-yellow-500 fill-yellow-500 drop-shadow-lg" />
            </div>
         )}

         {/* Avatar */}
         <div className={cn(
             "relative rounded-full p-1 transition-transform duration-300 group-hover:scale-110 border-2",
             isFirst ? "border-yellow-500 w-24 h-24 mb-3" : rank === 2 ? "border-gray-400 w-20 h-20 mb-2" : "border-amber-700 w-20 h-20 mb-2"
         )}>
            <Avatar className="w-full h-full">
                <AvatarImage src={`/avatars/${character.avatar}.png`} />
                <AvatarFallback>{character.name[0]}</AvatarFallback>
            </Avatar>
            <Badge className={cn(
                "absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0 text-xs font-bold border-2 border-background pointer-events-none",
                isFirst ? "bg-yellow-500" : rank === 2 ? "bg-gray-400" : "bg-amber-700"
            )}>
                {rank}
            </Badge>
         </div>

         {/* Info */}
         <div className="text-center space-y-1 z-10">
            <h3 className="font-bold text-sm md:text-base line-clamp-1">{character.name}</h3>
            <p className="text-[10px] md:text-xs text-muted-foreground line-clamp-1 max-w-[100px] mx-auto">
                 {new Intl.NumberFormat('ko-KR', { notation: "compact" }).format(character.views)} 대화
            </p>
         </div>

         {/* Podium Base */}
         <div className={cn(
             "w-full mt-auto rounded-t-lg bg-gradient-to-b from-muted to-transparent backdrop-blur-sm border-t border-x",
             heightClass
         )}>
            <div className="h-full w-full flex items-end justify-center pb-4 opacity-10 font-black text-6xl">
                {rank}
            </div>
         </div>
      </Link>
    )
  }

  return (
    <div className="flex items-end justify-center gap-2 md:gap-4 w-full max-w-md mx-auto pt-10 pb-6 px-4">
      <PodiumItem character={second} rank={2} />
      <PodiumItem character={first} rank={1} className="-mt-10 z-10" />
      <PodiumItem character={third} rank={3} />
    </div>
  )
}
