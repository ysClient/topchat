import { User } from "@/lib/types/chat"
import { characters, Character } from "@/lib/characters"

export const mockUser: User = {
  id: "user-1",
  name: "사용자",
  email: "user@topchat.com",
  avatar: "1",
  isPremium: false,
  stats: {
    totalChats: 156,
    totalCharacters: 3,
    totalHours: 24,
  }
}

export const mockCreatedCharacters: Character[] = [
  {
    ...characters[0],
    id: "my-char-1",
    name: "나만의 캐릭터",
    title: "[커스텀] 비밀의 친구",
    description: "내가 직접 만든 특별한 캐릭터입니다.",
    views: 12,
  }
]

export const mockFavoriteCharacters = characters.slice(0, 4)
