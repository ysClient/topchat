"use client"

import { useParams, useRouter } from "next/navigation"
import { characters } from "@/lib/characters"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ChevronLeft, MoreVertical, Phone, Video } from "lucide-react"
import { ChatInterface } from "@/components/chat/chat-interface"

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const character = characters.find((c) => c.id === params.id)

  if (!character) {
    return <div>Character not found</div>
  }

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Chat Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            className="-ml-2 h-9 w-9 rounded-full"
            onClick={() => router.back()}
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">뒤로가기</span>
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="h-9 w-9 border">
                <AvatarImage src={`/avatars/${character.avatar}.png`} />
                <AvatarFallback>{character.name[0]}</AvatarFallback>
              </Avatar>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-background"></span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold leading-none">{character.name}</span>
              <span className="text-[10px] text-muted-foreground mt-0.5">Online</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-muted-foreground">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Chat Interface */}
      <div className="flex-1 overflow-hidden relative">
        <ChatInterface character={character} />
      </div>
    </div>
  )
}
