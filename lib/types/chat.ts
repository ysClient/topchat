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

// ============ 채팅 API 타입 정의 ============
/**
 * 백엔드 API는 snake_case를 사용합니다
 */

export namespace ChatAPI {
  // ============ 기본 엔티티 ============

  /**
   * 채팅 세션 (대화방)
   */
  export interface Session {
    idx: number;
    character_idx: number;
    character_name?: string;
    character_avatar?: string;
    last_message_preview?: string;
    mem_no: number;
    model?: string;
    reg_dt?: string;
    update_dt?: string;
  }

  /**
   * 채팅 메시지
   */
  export interface Message {
    idx?: number;
    session_idx?: number;
    role: 'user' | 'assistant' | 'system';
    content: string;
    turn?: number;
    reg_dt?: string;
  }

  /**
   * 게임 변수 (캐릭터 채팅의 상태 변수)
   */
  export interface Variable {
    variable_idx: number;
    name: string;
    current_value: number;
    min_value?: number;
    max_value?: number;
  }

  // ============ 요청 타입 ============

  /**
   * 세션 생성 요청
   */
  export interface CreateSessionRequest {
    mem_no: number;
    character_idx: number;
    model?: string;
    start_idx?: number;
  }

  /**
   * 메시지 전송 요청
   */
  export interface SendMessageRequest {
    message: string;
  }

  /**
   * 턴 생성 요청 (SSE 스트리밍용)
   */
  export interface CreateTurnRequest {
    sessionId: number;
    userText: string;
  }

  // ============ 응답 타입 ============

  /**
   * 세션 생성 응답
   */
  export interface CreateSessionResponse {
    ok: boolean;
    session_idx?: number;
    sessionIdx?: number; // camelCase도 허용
    message?: string;
  }

  /**
   * 세션 조회 응답
   */
  export interface GetSessionResponse {
    ok: boolean;
    session?: Session;
    message?: string;
  }

  /**
   * 메시지 목록 조회 응답
   */
  export interface GetMessagesResponse {
    ok: boolean;
    messages?: Message[];
    message?: string;
  }

  /**
   * 변수 목록 조회 응답
   */
  export interface GetVariablesResponse {
    ok: boolean;
    variables?: Variable[];
    message?: string;
  }

  /**
   * 세션 목록 조회 응답
   */
  export interface GetSessionsResponse {
    ok: boolean;
    sessions?: Session[];
    message?: string;
  }

  /**
   * 메시지 전송 응답
   */
  export interface SendMessageResponse {
    ok: boolean;
    message?: string;
  }

  /**
   * 턴 생성 응답 (SSE용)
   */
  export interface CreateTurnResponse {
    ok: boolean;
    turnId: number;
  }

  // ============ SSE 이벤트 타입 ============

  /**
   * SSE Delta 이벤트 (텍스트 스트리밍)
   */
  export interface DeltaEvent {
    text: string;
    type?: 'narration' | 'dialogue';
    character?: string;
  }

  /**
   * SSE State 이벤트 (변수 상태 업데이트)
   */
  export interface StateEvent {
    variables?: Variable[];
    [key: string]: unknown;
  }

  /**
   * SSE Done 이벤트 (스트리밍 완료)
   */
  export interface DoneEvent {
    complete: boolean;
    [key: string]: unknown;
  }

  /**
   * SSE Choices 이벤트 (선택지)
   */
  export interface ChoicesEvent {
    choices: Array<{
      text: string;
      value: string;
    }>;
  }

  /**
   * SSE Suggested Replies 이벤트 (추천 답변)
   */
  export interface SuggestedRepliesEvent {
    replies: string[];
  }

  // ============ SSE 핸들러 타입 ============

  /**
   * 기본 SSE 스트리밍 핸들러
   */
  export interface StreamHandlers {
    onDelta: (data: DeltaEvent) => void;
    onState?: (data: StateEvent) => void;
    onDone?: (data: DoneEvent) => void;
    onError?: (error: unknown) => void;
  }

  /**
   * 구조화된 SSE 스트리밍 핸들러
   */
  export interface StructuredStreamHandlers {
    onNarration: (text: string) => void;
    onDialogue: (text: string, character: string) => void;
    onChoices?: (choices: ChoicesEvent['choices']) => void;
    onSuggestedReplies?: (replies: string[]) => void;
    onState?: (data: StateEvent) => void;
    onDone?: (data: DoneEvent) => void;
    onError?: (error: unknown) => void;
  }
}

// ============ 클라이언트 사이드 타입 (camelCase) ============

/**
 * 프론트엔드에서 사용하는 정규화된 세션 타입
 */
export interface ChatSession {
  id: number;
  characterId: number;
  characterName?: string;
  characterAvatar?: string;
  lastMessagePreview?: string;
  userId: number;
  model?: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * 프론트엔드에서 사용하는 정규화된 메시지 타입
 */
export interface ChatMessage {
  id?: number;
  sessionId?: number;
  role: 'user' | 'assistant' | 'system';
  content: string;
  turn?: number;
  createdAt?: string;
}

/**
 * 프론트엔드에서 사용하는 정규화된 변수 타입
 */
export interface ChatVariable {
  id: number;
  name: string;
  currentValue: number;
  minValue?: number;
  maxValue?: number;
}

// ============ 유틸리티 타입 변환 함수 ============

/**
 * API 세션을 클라이언트 세션으로 변환
 */
export function normalizeSession(session: ChatAPI.Session): ChatSession {
  return {
    id: session.idx,
    characterId: session.character_idx,
    characterName: session.character_name,
    characterAvatar: session.character_avatar,
    lastMessagePreview: session.last_message_preview,
    userId: session.mem_no,
    model: session.model,
    createdAt: session.reg_dt,
    updatedAt: session.update_dt,
  };
}

/**
 * API 메시지를 클라이언트 메시지로 변환
 */
export function normalizeMessage(message: ChatAPI.Message): ChatMessage {
  return {
    id: message.idx,
    sessionId: message.session_idx,
    role: message.role,
    content: message.content,
    turn: message.turn,
    createdAt: message.reg_dt,
  };
}

/**
 * API 변수를 클라이언트 변수로 변환
 */
export function normalizeVariable(variable: ChatAPI.Variable): ChatVariable {
  return {
    id: variable.variable_idx,
    name: variable.name,
    currentValue: variable.current_value,
    minValue: variable.min_value,
    maxValue: variable.max_value,
  };
}

/**
 * 클라이언트 세션을 API 요청으로 변환
 */
export function denormalizeSessionRequest(
  userId: number,
  characterId: number,
  options?: { model?: string; startIdx?: number }
): ChatAPI.CreateSessionRequest {
  return {
    mem_no: userId,
    character_idx: characterId,
    model: options?.model,
    start_idx: options?.startIdx,
  };
}
