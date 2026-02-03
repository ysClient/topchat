import { Character } from "@/lib/characters"
import { CharacterCard } from "@/components/character-card"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

interface GenreSectionProps {
  title: string
  subtitle?: string
  characters: Character[]
}

export function GenreSection({ title, subtitle, characters }: GenreSectionProps) {
  if (characters.length === 0) return null;

  return (
    <section className="space-y-3 py-4">
      <div className="flex items-center justify-between px-4 md:px-6">
        <div>
            <h2 className="text-lg font-bold tracking-tight">{title}</h2>
            {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-primary gap-0.5">
          더보기 <ChevronRight className="w-3 h-3" />
        </Button>
      </div>
      
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-4 p-4 pt-0">
          {characters.map((char) => (
            <div key={char.id} className="w-[150px] md:w-[180px]">
                <CharacterCard character={char} className="h-full" />
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  )
}
