"use client"

import * as React from "react"
import { Copy, RefreshCw, ThumbsUp, ThumbsDown, Pencil, Check, X, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { Textarea } from "@/components/ui/textarea"

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
  characterName: string
  characterAvatar: string
  onEdit?: (id: string, newContent: string) => void
  onRegenerate?: (id: string) => void
  isLast?: boolean
}

export function ChatMessage({ 
  message, 
  characterName, 
  characterAvatar,
  onEdit,
  onRegenerate,
  isLast
}: ChatMessageProps) {
  const [isEditing, setIsEditing] = React.useState(false)
  const [editValue, setEditValue] = React.useState(message.content)

  // Helper to parse text for actions (e.g. *action*)
  const renderContent = (content: string) => {
    // Split by asterisks to find actions
    const parts = content.split(/(\*[^*]+\*)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('*') && part.endsWith('*')) {
        // It's an action
        return (
          <span key={index} className="text-muted-foreground italic block my-1">
            {part.replace(/\*/g, '')}
          </span>
        );
      } else if (part.trim() === "") {
        return null;
      } else {
        // It's dialogue
        return <span key={index} className="block my-1">{part}</span>;
      }
    });
  };

  const handleSaveEdit = () => {
    if (onEdit && editValue.trim() !== message.content) {
        onEdit(message.id, editValue)
    }
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditValue(message.content)
    setIsEditing(false)
  }

  return (
    <div
      className={cn(
        "flex gap-4 w-full group animate-in fade-in slide-in-from-bottom-2 duration-300",
        message.role === "user" ? "justify-end" : "justify-start"
      )}
    >
      {message.role === "assistant" && (
        <Avatar className="h-10 w-10 mt-1 border-2 border-background shadow-sm shrink-0">
          <AvatarImage src={`/avatars/${characterAvatar}.png`} />
          <AvatarFallback>{characterName[0]}</AvatarFallback>
        </Avatar>
      )}

      <div className={cn(
          "flex flex-col gap-2 max-w-[85%] md:max-w-[75%]",
          message.role === "user" ? "items-end" : "items-start"
      )}>
          <div className="flex items-center gap-2 px-1">
               <span className="text-xs font-bold opacity-80 drop-shadow-sm">
                   {message.role === "user" ? "나" : characterName}
               </span>
          </div>
          
          {isEditing ? (
             <div className="w-full min-w-[300px] bg-background border rounded-xl p-3 shadow-lg z-10">
                <Textarea 
                    value={editValue} 
                    onChange={(e) => setEditValue(e.target.value)}
                    className="min-h-[100px] resize-none mb-2 bg-muted/50"
                />
                <div className="flex justify-end gap-2">
                    <Button size="sm" variant="ghost" onClick={handleCancelEdit} className="h-8 w-8 p-0">
                        <X className="h-4 w-4" />
                    </Button>
                    <Button size="sm" onClick={handleSaveEdit} className="h-8 w-8 p-0">
                        <Check className="h-4 w-4" />
                    </Button>
                </div>
             </div>
          ) : (
            <div
                className={cn(
                "rounded-2xl px-5 py-3 text-sm leading-relaxed shadow-sm whitespace-pre-wrap relative group/bubble transition-all",
                message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                    : "bg-white/90 dark:bg-zinc-800/90 text-foreground rounded-tl-sm backdrop-blur-sm border border-border/50"
                )}
            >
                {renderContent(message.content)}
                
                {/* TTS Button (Mock) */}
                {message.role === "assistant" && (
                    <button className="absolute -right-8 top-2 opacity-0 group-hover/bubble:opacity-100 transition-opacity text-muted-foreground hover:text-foreground">
                        <Play className="h-4 w-4 fill-current" />
                    </button>
                )}
            </div>
          )}

          {/* Action Menu */}
            {!isEditing && (
                <div className={cn(
                    "flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200",
                    message.role === "user" ? "flex-row-reverse" : "flex-row"
                )}>
                    <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground/70 hover:text-foreground hover:bg-background/50 rounded-full" onClick={() => setIsEditing(true)}>
                        <Pencil className="h-3 w-3" />
                    </Button>
                    {message.role === "assistant" && (
                        <>
                             <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground/70 hover:text-foreground hover:bg-background/50 rounded-full" onClick={() => onRegenerate?.(message.id)}>
                                <RefreshCw className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground/70 hover:text-foreground hover:bg-background/50 rounded-full">
                                <Copy className="h-3 w-3" />
                            </Button>
                             <div className="h-3 w-[1px] bg-border mx-1" />
                             <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground/70 hover:text-foreground hover:bg-background/50 rounded-full">
                                <ThumbsUp className="h-3 w-3" />
                            </Button>
                             <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground/70 hover:text-foreground hover:bg-background/50 rounded-full">
                                <ThumbsDown className="h-3 w-3" />
                            </Button>
                        </>
                    )}
                </div>
            )}
      </div>
    </div>
  )
}
