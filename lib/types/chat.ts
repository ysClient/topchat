import { Character } from "@/lib/characters"

export interface Chat {
  id: string
  character: Character
  lastMessage: string
  timestamp: string
  unread: number
  isPinned: boolean
  isOnline: boolean
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  isPremium: boolean
  stats: UserStats
}

export interface UserStats {
  totalChats: number
  totalCharacters: number
  totalHours: number
}
