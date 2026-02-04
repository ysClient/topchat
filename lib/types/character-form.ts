// Character Creation Form Types
// Separation of concerns: Types are isolated from components

export interface CharacterFormData {
  // Step 1: Basic Info
  name: string
  title: string
  genre: string
  description: string

  // Step 2: Appearance
  thumbnailFile: File | null      // 프로필/카드용 세로 이미지 (3:4)
  thumbnailPreview: string
  backgroundFile: File | null     // 상세페이지 배경용 가로 이미지 (16:9)
  backgroundPreview: string

  // Step 3: Personality & Background
  longDescription: string
  personality: PersonalityTraits
  tags: string[]

  // Step 4: Conversation Settings
  starterMessage: string
  exampleDialogues: ExampleDialogue[]
  tone: ConversationTone
  speechStyle: string
}

export interface PersonalityTraits {
  friendliness: number // 0-100 (차가움 - 다정함)
  formality: number    // 0-100 (캐주얼 - 격식체)
  humor: number        // 0-100 (진지함 - 유머러스)
  confidence: number   // 0-100 (수줍음 - 자신감)
  mystery: number      // 0-100 (솔직함 - 미스터리)
}

export interface ExampleDialogue {
  id: string
  userMessage: string
  characterResponse: string
}

export type ConversationTone =
  | 'romantic'      // 로맨틱
  | 'friendly'      // 친근한
  | 'mysterious'    // 미스테리
  | 'cold'          // 차가운
  | 'playful'       // 장난스러운
  | 'serious'       // 진지한

export type CharacterGenre =
  | '로맨스'
  | '판타지'
  | '일상'
  | '스릴러'
  | 'BL'
  | 'GL'
  | '로판'
  | '현판'
  | '무협'
  | '공포'
  | '코미디'
  | '드라마'

export const GENRES: { value: CharacterGenre; label: string; emoji: string }[] = [
  { value: '로맨스', label: '로맨스', emoji: '💕' },
  { value: '판타지', label: '판타지', emoji: '✨' },
  { value: '일상', label: '일상', emoji: '☀️' },
  { value: '스릴러', label: '스릴러', emoji: '🔪' },
  { value: 'BL', label: 'BL', emoji: '👬' },
  { value: 'GL', label: 'GL', emoji: '👭' },
  { value: '로판', label: '로판', emoji: '👑' },
  { value: '현판', label: '현판', emoji: '🏙️' },
  { value: '무협', label: '무협', emoji: '⚔️' },
  { value: '공포', label: '공포', emoji: '👻' },
  { value: '코미디', label: '코미디', emoji: '😂' },
  { value: '드라마', label: '드라마', emoji: '🎭' },
]

export const TONE_OPTIONS: { value: ConversationTone; label: string; description: string }[] = [
  { value: 'romantic', label: '로맨틱', description: '설렘과 감성이 담긴 대화' },
  { value: 'friendly', label: '친근한', description: '편안하고 가까운 느낌' },
  { value: 'mysterious', label: '미스테리', description: '비밀스럽고 궁금증을 유발' },
  { value: 'cold', label: '차가운', description: '쿨하고 무뚝뚝한 말투' },
  { value: 'playful', label: '장난스러운', description: '재미있고 가벼운 분위기' },
  { value: 'serious', label: '진지한', description: '무게감 있는 대화 스타일' },
]

export const POPULAR_TAGS = [
  '재벌남', '집착남', '후회남', '능력남', '마법사', '다정남',
  '츤데레', '짝사랑', '오피스', '캠퍼스', '황제', '기사',
  '뱀파이어', '늑대인간', '악역', '빌런', '미인', '천재',
  '암살자', '용병', '왕자', '공주', '하녀', '집사'
]

export const PERSONALITY_LABELS = {
  friendliness: { min: '차가운', max: '다정한' },
  formality: { min: '반말', max: '존댓말' },
  humor: { min: '진지한', max: '유머러스' },
  confidence: { min: '수줍은', max: '자신감' },
  mystery: { min: '솔직한', max: '비밀스러운' },
}

// Form validation
export interface FormValidation {
  isValid: boolean
  errors: Partial<Record<keyof CharacterFormData, string>>
}

export const DEFAULT_FORM_DATA: CharacterFormData = {
  name: '',
  title: '',
  genre: '',
  description: '',
  thumbnailFile: null,
  thumbnailPreview: '',
  backgroundFile: null,
  backgroundPreview: '',
  longDescription: '',
  personality: {
    friendliness: 50,
    formality: 50,
    humor: 50,
    confidence: 50,
    mystery: 50,
  },
  tags: [],
  starterMessage: '',
  exampleDialogues: [],
  tone: 'friendly',
  speechStyle: '',
}

// Step configuration
export interface FormStep {
  id: number
  title: string
  description: string
  icon: string
}

export const FORM_STEPS: FormStep[] = [
  { id: 1, title: '기본 정보', description: '캐릭터의 기본 정보를 입력하세요', icon: 'user' },
  { id: 2, title: '외형', description: '캐릭터의 이미지를 설정하세요', icon: 'image' },
  { id: 3, title: '성격 & 배경', description: '캐릭터의 성격과 스토리를 작성하세요', icon: 'sparkles' },
  { id: 4, title: '대화 설정', description: '캐릭터의 대화 스타일을 설정하세요', icon: 'message' },
]
