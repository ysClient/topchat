import { Chat } from "@/lib/types/chat"
import { ChatItem } from "./chat-item"

interface ChatListProps {
  chats: Chat[]
  title: string
}

export function ChatList({ chats, title }: ChatListProps) {
  if (chats.length === 0) return null

  return (
    <div>
      <div className="px-4 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider bg-muted/30">
        {title}
      </div>
      <div className="divide-y divide-border/50">
        {chats.map(chat => (
          <ChatItem key={chat.id} chat={chat} />
        ))}
      </div>
    </div>
  )
}
