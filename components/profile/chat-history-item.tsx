import Link from "next/link"
import { Character } from "@/lib/characters"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface ChatHistoryItemProps {
  character: Character
  timeLabel: string
}

export function ChatHistoryItem({ character, timeLabel }: ChatHistoryItemProps) {
  return (
    <Link
      href={`/chat/${character.id}`}
      className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors"
    >
      <Avatar className="h-12 w-12 flex-shrink-0">
        <AvatarImage src={`/avatars/${character.avatar}.png`} />
        <AvatarFallback>{character.name[0]}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0 overflow-hidden">
        <p className="font-medium truncate">{character.name}</p>
        <p className="text-xs text-muted-foreground line-clamp-2 break-all">
          {character.starterMessage}
        </p>
      </div>
      <div className="text-xs text-muted-foreground flex-shrink-0 ml-2">{timeLabel}</div>
    </Link>
  )
}
