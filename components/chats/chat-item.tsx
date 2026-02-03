import Link from "next/link"
import { Chat } from "@/lib/types/chat"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MoreHorizontal, Pin, Trash2, BellOff } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface ChatItemProps {
  chat: Chat
}

export function ChatItem({ chat }: ChatItemProps) {
  const genre = chat.character.title.match(/\[(.*?)\]/)?.[1]

  return (
    <Link
      href={`/chat/${chat.character.id}`}
      className="flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors relative group"
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        <Avatar className="h-14 w-14 border-2 border-background shadow-sm">
          <AvatarImage src={`/avatars/${chat.character.avatar}.png`} />
          <AvatarFallback className="text-lg font-semibold bg-primary/10">
            {chat.character.name[0]}
          </AvatarFallback>
        </Avatar>
        {chat.isOnline && (
          <span className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-green-500 border-2 border-background" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {chat.isPinned && (
            <Pin className="h-3 w-3 text-primary fill-primary" />
          )}
          <span className="font-semibold text-[15px] truncate">
            {chat.character.name}
          </span>
          {genre && (
            <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
              {genre}
            </span>
          )}
          <span className="text-xs text-muted-foreground ml-auto flex-shrink-0">
            {chat.timestamp}
          </span>
        </div>

        <p className={cn(
          "text-sm truncate",
          chat.unread > 0 ? "text-foreground font-medium" : "text-muted-foreground"
        )}>
          {chat.lastMessage}
        </p>
      </div>

      {/* Unread badge */}
      {chat.unread > 0 && (
        <div className="flex-shrink-0 min-w-[20px] h-5 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center px-1.5">
          {chat.unread}
        </div>
      )}

      {/* Actions */}
      <ChatItemActions chat={chat} />
    </Link>
  )
}

function ChatItemActions({ chat }: ChatItemProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 top-1/2 -translate-y-1/2"
          onClick={(e) => e.preventDefault()}
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem>
          <Pin className="h-4 w-4 mr-2" />
          {chat.isPinned ? "고정 해제" : "대화 고정"}
        </DropdownMenuItem>
        <DropdownMenuItem>
          <BellOff className="h-4 w-4 mr-2" />
          알림 끄기
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive">
          <Trash2 className="h-4 w-4 mr-2" />
          대화 삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
