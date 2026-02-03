"use client"

import * as React from "react"
import { Send, Paperclip, Image as ImageIcon, Mic, RefreshCw, Copy, ThumbsUp, ThumbsDown, MoreVertical, MoveUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Character } from "@/lib/characters"
import { cn } from "@/lib/utils"

interface ChatInterfaceProps {
  character: Character
}

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function ChatInterface({ character }: ChatInterfaceProps) {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: character.starterMessage,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  // Auto-scroll to bottom
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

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
    
    // Reset height
    if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
    }

    // Mock response delay
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `[${character.name}의 답변]\n\n"${userMessage.content}"라고 하셨군요. 흥미로운 이야기네요. 더 들려주시겠어요?`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault()
          handleSend()
      }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] overflow-hidden bg-background">
      {/* Messages Area */}
      <ScrollArea className="flex-1 min-h-0 p-4">
        <div className="max-w-3xl mx-auto flex flex-col gap-6 py-6 pb-4">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-4 w-full",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role === "assistant" && (
                <Avatar className="h-8 w-8 mt-1 border shrink-0">
                  <AvatarImage src={`/avatars/${character.avatar}.png`} />
                  <AvatarFallback>{character.name[0]}</AvatarFallback>
                </Avatar>
              )}

              <div className={cn(
                  "flex flex-col gap-2 max-w-[80%]",
                  message.role === "user" ? "items-end" : "items-start"
              )}>
                  <div className="flex items-center gap-2">
                       <span className="text-xs font-medium opacity-90">
                           {message.role === "user" ? "나" : character.name}
                       </span>
                  </div>
                  
                  <div
                    className={cn(
                      "rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm whitespace-pre-wrap",
                      message.role === "user"
                        ? "bg-primary text-primary-foreground rounded-tr-sm"
                        : "bg-muted text-foreground rounded-tl-sm"
                    )}
                  >
                    {message.content}
                  </div>

                  {/* Assistant Actions */}
                    {message.role === "assistant" && (
                        <div className="flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:bg-muted">
                                <Copy className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:bg-muted">
                                <RefreshCw className="h-3 w-3" />
                            </Button>
                             <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:bg-muted">
                                <ThumbsUp className="h-3 w-3" />
                            </Button>
                             <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:bg-muted">
                                <ThumbsDown className="h-3 w-3" />
                            </Button>
                        </div>
                    )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-4 w-full justify-start">
               <Avatar className="h-8 w-8 mt-1 border shrink-0">
                  <AvatarImage src={`/avatars/${character.avatar}.png`} />
                  <AvatarFallback>{character.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-medium opacity-90">{character.name}</span>
                    </div>
                    <div className="flex gap-1 items-center h-10 px-4 bg-muted/50 rounded-2xl rounded-tl-sm animate-pulse">
                         <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce delay-0"></span>
                         <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce delay-150"></span>
                         <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce delay-300"></span>
                    </div>
                </div>
            </div>
          )}
          
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      {/* Input Area (Sticky Bottom) */}
      <div className="p-4 bg-background border-t">
        <div className="max-w-3xl mx-auto relative rounded-3xl bg-muted/50 border focus-within:ring-1 focus-within:ring-ring focus-within:bg-muted transition-all duration-200">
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
                        "h-8 w-8 rounded-full transition-all duration-200 bg-foreground text-background disabled:bg-foreground/50 disabled:text-background/50",
                        inputValue.trim() ? "opacity-100" : "opacity-30"
                    )}
                    disabled={!inputValue.trim() || isLoading}
                    onClick={handleSend}
                >
                    <MoveUp className="h-4 w-4" />
                </Button>
            </div>
        </div>
        <div className="text-center text-xs text-muted-foreground mt-2">
            AI는 실수를 할 수 있습니다. 중요한 정보를 확인하세요.
        </div>
      </div>
    </div>
  )
}
