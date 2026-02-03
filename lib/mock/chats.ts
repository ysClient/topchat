import { characters } from "@/lib/characters"
import { Chat } from "@/lib/types/chat"

export const mockChats: Chat[] = [
  {
    id: "chat-1",
    character: characters[0],
    lastMessage: "오랜만이군. 내 회사에서 일하고 있었을 줄은 몰랐는데.",
    timestamp: "방금 전",
    unread: 3,
    isPinned: true,
    isOnline: true,
  },
  {
    id: "chat-2",
    character: characters[1],
    lastMessage: "당신의 그 마력... 아주 흥미로워요.",
    timestamp: "10분 전",
    unread: 1,
    isPinned: true,
    isOnline: true,
  },
  {
    id: "chat-3",
    character: characters[2],
    lastMessage: "어, 왔어? 오늘 수업 힘들었지?",
    timestamp: "1시간 전",
    unread: 0,
    isPinned: false,
    isOnline: true,
  },
  {
    id: "chat-4",
    character: characters[3],
    lastMessage: "...봤어? 어디까지 봤어?",
    timestamp: "3시간 전",
    unread: 0,
    isPinned: false,
    isOnline: false,
  },
  {
    id: "chat-5",
    character: characters[4],
    lastMessage: "김사원, 이 보고서 다시 작성해오세요.",
    timestamp: "어제",
    unread: 0,
    isPinned: false,
    isOnline: false,
  },
  {
    id: "chat-6",
    character: characters[5],
    lastMessage: "내 허락 없이는 한 발자국도 못 나가.",
    timestamp: "2일 전",
    unread: 0,
    isPinned: false,
    isOnline: true,
  },
]
