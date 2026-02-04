import Link from "next/link"
import { MessageCircle, MoreHorizontal, User } from "lucide-react"
import { Character } from "@/lib/characters"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface CharacterCardProps {
  character: Character
  className?: string
}

export function CharacterCard({ character, className }: CharacterCardProps) {
  // Extract genre from title if possible (e.g., "[Genre] Title" -> "Genre")
  const genre = character.title.match(/\[(.*?)\]/)?.[1];
  const displayTitle = genre ? character.title.replace(`[${genre}]`, "").trim() : character.title;

  return (
    <Link href={`/character/${character.id}`} className={cn("group block h-full", className)}>
      <Card className="h-full overflow-hidden border-0 bg-transparent shadow-none transition-all hover:-translate-y-1">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-muted">
          {/* Main Character Image */}
          <div className="absolute inset-0 bg-muted transition-transform duration-500 group-hover:scale-105">
             <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-muted/50 to-muted text-muted-foreground">
                <img 
                  src="/thumbnail.webp" 
                  alt={character.name}
                  className="h-full w-full object-cover"
                />
             </div>
          </div>

          {/* Status Badge (Simulated) */}
          <div className="absolute left-2 md:left-3 top-2 md:top-3 z-10">
            <Badge variant="secondary" className="bg-background/80 backdrop-blur-md text-[11px] md:text-xs font-medium border-0 shadow-sm px-2 md:px-2.5 py-0.5 md:py-1">
              <span className="mr-1 md:mr-1.5 inline-block h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></span>
              Online
            </Badge>
          </div>

          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none" />

          {/* Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 text-white">
            <div className="mb-1.5 md:mb-2 flex items-center gap-1.5 md:gap-2">
              <Avatar className="h-5 w-5 md:h-6 md:w-6 border border-white/20">
                <AvatarImage src={`/avatars/${character.avatar}.png`} />
                <AvatarFallback className="text-[9px] md:text-[10px] text-black bg-white">{character.name[0]}</AvatarFallback>
              </Avatar>
              <span className="text-[11px] md:text-xs font-medium text-white/90 shadow-black drop-shadow-md">
                {character.name}
              </span>
              {genre && (
                <Badge variant="outline" className="ml-auto border-white/30 text-[9px] md:text-[10px] text-white/80 hover:bg-white/10 px-1.5 md:px-2 py-0.5">
                  {genre}
                </Badge>
              )}
            </div>

            <h3 className="line-clamp-1 text-base md:text-lg font-bold text-white shadow-black drop-shadow-md mb-1">
              {displayTitle}
            </h3>

            <p className="line-clamp-2 text-[11px] md:text-xs text-white/70 mb-2 md:mb-3">
              {character.description}
            </p>

            <div className="flex items-center justify-between opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
               <div className="flex gap-1">
                  {character.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-[9px] md:text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-white/80">
                        #{tag}
                      </span>
                  ))}
               </div>
               <div className="flex items-center gap-1 text-[9px] md:text-[10px] text-white/60">
                 <MessageCircle className="h-3 w-3 md:h-3.5 md:w-3.5" />
                 {new Intl.NumberFormat('ko-KR', { notation: "compact" }).format(character.views)}
               </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
