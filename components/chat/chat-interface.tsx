"use client"

import * as React from "react"
import { Send, Paperclip, Image as ImageIcon, Mic, X, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Character } from "@/lib/characters"
import { cn } from "@/lib/utils"
import { ChatMessage, Message } from "@/components/chat/chat-message"

interface ChatInterfaceProps {
  character: Character
  initialMessage?: string
}

export function ChatInterface({ character, initialMessage }: ChatInterfaceProps) {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: initialMessage || character.starterMessage,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [unlockableImage, setUnlockableImage] = React.useState<string | null>(null)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  // Auto-scroll to bottom
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, isLoading, unlockableImage])

  // Auto-resize textarea
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value)
    if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)
    setUnlockableImage(null) // Hide previous unlockable if any
    
    // Reset height
    if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
    }

    // Mock response delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `*당신의 말에 귀를 기울이며*\n\n"${userMessage.content}"... 그렇군요. \n\n*잠시 생각에 잠긴 듯 턱을 괴며*\n\n더 자세히 이야기해 줄 수 있나요?`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)

      // Randomly trigger unlockable image event (for demo, 50% chance)
      if (Math.random() > 0.5) {
          setTimeout(() => {
              setUnlockableImage(character.backgroundImage || "/banner.webp")
          }, 500)
      }
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault()
          handleSend()
      }
  }

  const handleEditMessage = (id: string, newContent: string) => {
      setMessages(prev => prev.map(msg => 
          msg.id === id ? { ...msg, content: newContent } : msg
      ))
  }

  const handleRegenerate = (id: string) => {
      setIsLoading(true);
      setTimeout(() => {
          setMessages(prev => prev.map(msg => 
              msg.id === id ? { ...msg, content: "*다시 생각해보니...*\n\n다른 관점에서 말씀드리자면, 그것도 일리가 있네요." } : msg
          ))
          setIsLoading(false);
      }, 1000)
  }

  const handleUnlock = () => {
      alert("🔒 프리미엄 일러스트를 해금하시겠습니까? (BM 기능 연동 필요)")
  }

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background relative">
      {/* Immersive Background Layer */}
      <div className="absolute inset-0 z-0">
         {character.backgroundImage ? (
             <>
                <img 
                    src={character.backgroundImage} 
                    className="w-full h-full object-cover opacity-30 blur-sm" 
                    alt="Background" 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
             </>
         ) : (
             <div className="w-full h-full bg-gradient-to-b from-primary/5 to-background" />
         )}
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 min-h-0 p-4 z-10">
        <div className="max-w-3xl mx-auto flex flex-col gap-6 py-6 pb-4">
          {messages.map((message, index) => (
            <ChatMessage 
                key={message.id}
                message={message}
                characterName={character.name}
                characterAvatar={character.avatar}
                onEdit={handleEditMessage}
                onRegenerate={handleRegenerate}
                isLast={index === messages.length - 1}
            />
          ))}

          {isLoading && (
            <div className="flex gap-4 w-full justify-start animate-pulse">
               <Avatar className="h-10 w-10 mt-1 border shrink-0">
                  <AvatarImage src={`/avatars/${character.avatar}.png`} />
                  <AvatarFallback>{character.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-bold opacity-80">{character.name}</span>
                    </div>
                    <div className="flex gap-1 items-center h-10 px-5 bg-white/80 dark:bg-zinc-800/80 rounded-2xl rounded-tl-sm shadow-sm backdrop-blur-sm">
                         <span className="w-1.5 h-1.5 bg-foreground/60 rounded-full animate-bounce delay-0"></span>
                         <span className="w-1.5 h-1.5 bg-foreground/60 rounded-full animate-bounce delay-150"></span>
                         <span className="w-1.5 h-1.5 bg-foreground/60 rounded-full animate-bounce delay-300"></span>
                    </div>
                </div>
            </div>
          )}
          
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      {/* Input Area (Sticky Bottom) */}
      <div className="px-4 py-2 bg-background border-t z-20 relative">
        
        {/* Unlockable Image Banner (Floating above input) */}
        {unlockableImage && (
            <div className="absolute bottom-full left-0 right-0 px-4 pb-2 flex justify-center z-30 pointer-events-none">
                <div className="pointer-events-auto bg-background/80 backdrop-blur-md border rounded-xl p-2 pr-3 shadow-lg flex items-center gap-3 max-w-sm w-full animate-in slide-in-from-bottom-2 fade-in duration-300">
                    {/* Blurred Thumbnail */}
                    <div className="relative h-12 w-12 rounded-lg overflow-hidden shrink-0 border border-white/10">
                        <img src={unlockableImage} className="h-full w-full object-cover blur-sm scale-110" alt="Secret" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <Lock className="h-4 w-4 text-white drop-shadow-md" />
                        </div>
                    </div>
                    
                    {/* Text */}
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate text-foreground">시크릿 일러스트 도착 🎁</p>
                        <p className="text-[10px] text-muted-foreground truncate">지금 바로 확인해보세요!</p>
                    </div>
                    
                    {/* Action */}
                    <Button size="sm" className="h-8 px-3 shrink-0 rounded-full font-semibold bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 border-0 text-white shadow-md" onClick={handleUnlock}>
                        해금
                    </Button>
                    
                    {/* Close */}
                    <button 
                        onClick={() => setUnlockableImage(null)}
                        className="absolute -top-2 -right-2 bg-background border rounded-full p-0.5 text-muted-foreground hover:text-foreground shadow-sm"
                    >
                        <X className="h-3 w-3" />
                    </button>
                </div>
            </div>
        )}

        <div className="max-w-3xl mx-auto relative rounded-3xl bg-muted/50 border focus-within:ring-1 focus-within:ring-ring focus-within:bg-muted transition-all duration-200 shadow-sm">
            <Textarea
              ref={textareaRef}
              placeholder={`${character.name}에게 메시지 보내기...`}
              value={inputValue}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              rows={1}
              className="min-h-[3rem] max-h-[200px] w-full resize-none border-0 bg-transparent py-4 pl-4 pr-12 focus-visible:ring-0 placeholder:text-muted-foreground/80"
            />
            
            <div className="flex items-center justify-between p-2 pl-4">
                <div className="flex items-center gap-1">
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground rounded-full hover:bg-background">
                        <ImageIcon className="h-5 w-5" />
                     </Button>
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground rounded-full hover:bg-background">
                         <Paperclip className="h-5 w-5" />
                     </Button>
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground rounded-full hover:bg-background">
                         <Mic className="h-5 w-5" />
                     </Button>
                </div>
                <Button 
                    size="icon" 
                    className={cn(
                        "h-8 w-8 rounded-full transition-all duration-200",
                        inputValue.trim() ? "opacity-100 scale-100" : "opacity-30 scale-90"
                    )}
                    disabled={!inputValue.trim() || isLoading}
                    onClick={handleSend}
                >
                    <Send className="h-4 w-4" />
                </Button>
            </div>
        </div>
        <div className="text-center text-[10px] text-muted-foreground mt-2 opacity-70">
            캐릭터의 말은 모두 허구이며 실제 인물과 관련이 없습니다.
        </div>
      </div>
    </div>
  )
}
