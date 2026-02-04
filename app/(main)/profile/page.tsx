"use client"

import { useState } from "react"
import { characters } from "@/lib/characters"
import { mockUser, mockCreatedCharacters, mockFavoriteCharacters } from "@/lib/mock/user"
import { CharacterCard } from "@/components/character-card"
import { EmptyState } from "@/components/empty-state"
import {
  ProfileHeader,
  ProfileStats,
  PremiumBanner,
  CreateCharacterButton,
  ChatHistoryItem
} from "@/components/profile"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Heart, Sparkles, BookOpen } from "lucide-react"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("favorites")

  return (
    <div className="flex flex-col h-full bg-background">
      <ScrollArea className="flex-1">
        <div className="pb-24 md:pb-20">
          <ProfileHeader user={mockUser} />

          <div className="px-4 md:px-6 lg:px-8 space-y-4 md:space-y-6 container mx-auto">
            <ProfileStats stats={mockUser.stats} />

            {!mockUser.isPremium && <PremiumBanner />}

            <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}

interface ProfileTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

function ProfileTabs({ activeTab, onTabChange }: ProfileTabsProps) {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange}>
      <TabsList className="w-full h-11 md:h- p-1 py-6 bg-muted/50 rounded-xl">
        <TabsTrigger
          value="favorites"
          className="flex-1 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs md:text-sm py-6"
        >
          <Heart className="h-3.5 w-3.5 md:h-4 md:w-4 mr-1.5 md:mr-2" />
          <span className="hidden sm:inline">즐겨찾기</span>
          <span className="sm:hidden">즐찾</span>
        </TabsTrigger>
        <TabsTrigger
          value="created"
          className="flex-1 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs md:text-sm py-6"
        >
          <Sparkles className="h-3.5 w-3.5 md:h-4 md:w-4 mr-1.5 md:mr-2" />
          <span className="hidden sm:inline">내 캐릭터</span>
          <span className="sm:hidden">캐릭터</span>
        </TabsTrigger>
        <TabsTrigger
          value="history"
          className="flex-1 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs md:text-sm py-6"
        >
          <BookOpen className="h-3.5 w-3.5 md:h-4 md:w-4 mr-1.5 md:mr-2" />
          <span className="hidden sm:inline">히스토리</span>
          <span className="sm:hidden">기록</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="favorites" className="mt-4">
        <FavoritesTab />
      </TabsContent>

      <TabsContent value="created" className="mt-4">
        <CreatedTab />
      </TabsContent>

      <TabsContent value="history" className="mt-4">
        <HistoryTab />
      </TabsContent>
    </Tabs>
  )
}

function FavoritesTab() {
  if (mockFavoriteCharacters.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="즐겨찾기한 캐릭터가 없어요"
        description="마음에 드는 캐릭터를 즐겨찾기에 추가해보세요"
        actionLabel="캐릭터 둘러보기"
        actionHref="/explore"
      />
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {mockFavoriteCharacters.map(char => (
        <CharacterCard key={char.id} character={char} />
      ))}
    </div>
  )
}

function CreatedTab() {
  return (
    <div className="space-y-4">
      <CreateCharacterButton />

      {mockCreatedCharacters.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 md:gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {mockCreatedCharacters.map(char => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Sparkles}
          title="아직 만든 캐릭터가 없어요"
          description="나만의 캐릭터를 만들어 대화해보세요"
        />
      )}
    </div>
  )
}

function HistoryTab() {
  const historyCharacters = characters.slice(0, 5)
  const getTimeLabel = (index: number) => index === 0 ? "오늘" : `${index}일 전`

  return (
    <div className="space-y-3">
      {historyCharacters.map((char, index) => (
        <ChatHistoryItem
          key={char.id}
          character={char}
          timeLabel={getTimeLabel(index)}
        />
      ))}
    </div>
  )
}
