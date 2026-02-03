"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { mockChats } from "@/lib/mock/chats"
import { ChatList } from "@/components/chats"
import { EmptyState } from "@/components/empty-state"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, MessageCirclePlus } from "lucide-react"

export default function ChatsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const { pinnedChats, recentChats } = useMemo(() => {
    const filtered = mockChats.filter(c =>
      c.character.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    return {
      pinnedChats: filtered.filter(c => c.isPinned),
      recentChats: filtered.filter(c => !c.isPinned),
    }
  }, [searchQuery])

  const isEmpty = pinnedChats.length === 0 && recentChats.length === 0

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold">내 채팅</h1>
          <Button size="sm" className="rounded-full gap-1.5">
            <MessageCirclePlus className="h-4 w-4" />
            <span className="hidden sm:inline">새 대화</span>
          </Button>
        </div>

        <SearchInput value={searchQuery} onChange={setSearchQuery} />
      </header>

      {/* Content */}
      <ScrollArea className="flex-1">
        <div className="pb-20">
          {isEmpty ? (
            <EmptyState
              icon={MessageCirclePlus}
              title="아직 대화가 없어요"
              description="마음에 드는 캐릭터와 대화를 시작해보세요"
              actionLabel="캐릭터 둘러보기"
              actionHref="/explore"
            />
          ) : (
            <>
              <ChatList chats={pinnedChats} title="고정됨" />
              <ChatList chats={recentChats} title="최근 대화" />
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
}

function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <input
        type="text"
        placeholder="캐릭터 이름으로 검색"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-10 pl-10 pr-4 rounded-xl bg-muted/50 border-0 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </div>
  )
}
