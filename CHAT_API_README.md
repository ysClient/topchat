# 캐릭터 채팅 API 사용 가이드

Next.js 프로젝트에서 캐릭터 채팅 API를 사용하기 위한 완전한 가이드입니다.

## 📁 프로젝트 구조

```
lib/
├── api/
│   ├── client.ts              # 공용 API 클라이언트
│   ├── example.ts             # API 클라이언트 사용 예시
│   └── README.md              # API 클라이언트 가이드
├── services/
│   └── chat-service.ts        # 채팅 서비스 레이어
└── types/
    └── chat.ts                # 채팅 타입 정의

hooks/
├── use-chat.ts                # 채팅 관리 훅
└── use-chat-sse.ts            # SSE 스트리밍 훅

examples/
└── chat-usage.tsx             # 사용 예시 컴포넌트
```

## 🚀 설치

### 1. 필수 패키지

SSE 스트리밍 기능을 사용하려면 다음 패키지를 설치하세요:

```bash
npm install @microsoft/fetch-event-source
```

### 2. 환경 변수 설정

`.env.local` 파일에 API URL을 설정하세요:

```bash
NEXT_PUBLIC_API_URL=https://your-api-url.com
```

## 📚 계층 구조

```
┌─────────────────────────────────────┐
│   React Components (UI Layer)      │
├─────────────────────────────────────┤
│   Hooks (useChat, useChatSSE)      │  ← 상태 관리 & 비즈니스 로직
├─────────────────────────────────────┤
│   Services (chat-service.ts)       │  ← API 호출 & 데이터 변환
├─────────────────────────────────────┤
│   API Client (client.ts)           │  ← HTTP 통신 레이어
├─────────────────────────────────────┤
│   Types (chat.ts)                  │  ← 타입 정의
└─────────────────────────────────────┘
```

## 🎯 주요 기능

### 1. 채팅 세션 관리
- ✅ 세션 생성
- ✅ 세션 조회
- ✅ 세션 목록 조회
- ✅ 메시지 조회
- ✅ 변수 상태 조회

### 2. 실시간 스트리밍
- ✅ SSE (Server-Sent Events) 스트리밍
- ✅ 기본 스트리밍 (delta, state, done)
- ✅ 구조화된 스트리밍 (narration, dialogue, choices)
- ✅ 스트리밍 중단 기능

## 📖 사용 방법

### 기본 채팅 관리

```tsx
'use client';

import { useChat } from '@/hooks/use-chat';

export function ChatComponent() {
  const {
    session,
    messages,
    loading,
    error,
    createSession,
    loadMessages,
    sendMessage,
  } = useChat();

  const handleCreateSession = async () => {
    const sessionId = await createSession({
      mem_no: 1,           // 사용자 ID
      character_idx: 123,  // 캐릭터 ID
      model: 'gpt-4',
    });

    if (sessionId) {
      await loadMessages(sessionId);
    }
  };

  return (
    <div>
      <button onClick={handleCreateSession}>
        새 채팅 시작
      </button>

      {messages.map((msg, idx) => (
        <div key={idx}>
          <strong>{msg.role}:</strong> {msg.content}
        </div>
      ))}
    </div>
  );
}
```

### SSE 실시간 스트리밍

```tsx
'use client';

import { useState } from 'react';
import { useChatSSE } from '@/hooks/use-chat-sse';

export function StreamingChat() {
  const [text, setText] = useState('');
  const { streaming, createAndStreamTurn } = useChatSSE();

  const handleSend = async () => {
    setText('');

    await createAndStreamTurn(123, '안녕하세요!', {
      onDelta: (data) => {
        setText((prev) => prev + data.text);
      },
      onDone: () => {
        console.log('스트리밍 완료');
      },
    });
  };

  return (
    <div>
      <div>{text}</div>
      <button onClick={handleSend} disabled={streaming}>
        전송
      </button>
    </div>
  );
}
```

### 간단한 스트리밍

```tsx
'use client';

import { useSimpleStreamChat } from '@/hooks/use-chat-sse';

export function SimpleChat() {
  const { text, streaming, streamMessage } = useSimpleStreamChat();

  return (
    <div>
      <div>{text}</div>
      <button
        onClick={() => streamMessage(123, '안녕하세요!')}
        disabled={streaming}
      >
        전송
      </button>
    </div>
  );
}
```

## 🔧 API 엔드포인트

### 세션 관리

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| POST | `/v1/chat/sessions` | 세션 생성 |
| GET | `/v1/chat/sessions` | 세션 목록 조회 |
| GET | `/v1/chat/sessions/:id` | 세션 조회 |
| GET | `/v1/chat/sessions/:id/messages` | 메시지 목록 조회 |
| GET | `/v1/chat/sessions/:id/variables` | 변수 상태 조회 |

### 메시지 & 스트리밍

| 메서드 | 엔드포인트 | 설명 |
|--------|-----------|------|
| POST | `/v1/chat/sessions/:id/messages` | 메시지 전송 |
| POST | `/v1/chat/sessions/:id/turns` | 턴 생성 (SSE용) |
| POST | `/v1/chat/turns/:id/stream` | 기본 스트리밍 |
| POST | `/v1/chat/turns/:id/stream-structured` | 구조화된 스트리밍 |

## 📝 타입 정의

### 주요 타입

```typescript
// 세션
interface Session {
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

// 메시지
interface Message {
  idx?: number;
  session_idx?: number;
  role: 'user' | 'assistant' | 'system';
  content: string;
  turn?: number;
  reg_dt?: string;
}

// 변수 (게임 상태)
interface Variable {
  variable_idx: number;
  name: string;
  current_value: number;
  min_value?: number;
  max_value?: number;
}
```

### 타입 변환

백엔드 API는 snake_case를 사용하지만, 프론트엔드에서는 camelCase로 변환할 수 있습니다:

```typescript
import { normalizeSession, normalizeMessage } from '@/lib/types/chat';

// API 응답 → 클라이언트 타입
const clientSession = normalizeSession(apiSession);
const clientMessage = normalizeMessage(apiMessage);
```

## 🎨 Hook 상세 설명

### useChat

채팅 세션과 메시지 관리를 위한 종합 Hook

```typescript
const {
  // State
  session,        // 현재 세션
  sessions,       // 세션 목록
  messages,       // 메시지 목록
  variables,      // 변수 상태
  loading,        // 로딩 상태
  error,          // 에러 메시지

  // Actions
  createSession,          // 세션 생성
  loadSession,            // 세션 조회
  loadSessions,           // 세션 목록 조회
  loadMessages,           // 메시지 조회
  loadVariables,          // 변수 조회
  sendMessage,            // 메시지 전송
  createAndLoad,          // 세션 생성 + 초기화
  loadFullSessionData,    // 전체 데이터 로드
  clearError,             // 에러 초기화
} = useChat();
```

### useChatSSE

SSE 스트리밍을 위한 Hook

```typescript
const {
  // State
  streaming,      // 스트리밍 진행 중 여부
  error,          // 에러 메시지

  // Actions
  streamTurn,                 // 기본 스트리밍
  streamTurnStructured,       // 구조화된 스트리밍
  createAndStreamTurn,        // 턴 생성 + 스트리밍
  createAndStreamStructured,  // 턴 생성 + 구조화된 스트리밍
  stopStreaming,              // 스트리밍 중단
  clearError,                 // 에러 초기화
} = useChatSSE();
```

### useSimpleStreamChat

간단한 텍스트 스트리밍을 위한 Hook

```typescript
const {
  text,           // 스트리밍된 텍스트
  streaming,      // 스트리밍 진행 중 여부
  error,          // 에러 메시지
  streamMessage,  // 메시지 스트리밍
  stopStreaming,  // 스트리밍 중단
  reset,          // 초기화
} = useSimpleStreamChat();
```

## 🔄 SSE 이벤트 타입

### 기본 스트리밍

```typescript
await createAndStreamTurn(sessionId, userText, {
  onDelta: (data) => {
    // 텍스트 조각 수신
    console.log(data.text);
  },
  onState: (data) => {
    // 변수 상태 업데이트
    console.log(data.variables);
  },
  onDone: (data) => {
    // 스트리밍 완료
    console.log('완료');
  },
  onError: (error) => {
    // 에러 처리
    console.error(error);
  },
});
```

### 구조화된 스트리밍

```typescript
await createAndStreamStructured(sessionId, userText, {
  onNarration: (text) => {
    // 나레이션 텍스트
    console.log('나레이션:', text);
  },
  onDialogue: (text, character) => {
    // 캐릭터 대화
    console.log(`${character}: ${text}`);
  },
  onChoices: (choices) => {
    // 선택지
    console.log('선택지:', choices);
  },
  onSuggestedReplies: (replies) => {
    // 추천 답변
    console.log('추천 답변:', replies);
  },
  onDone: (data) => {
    console.log('완료');
  },
});
```

## 🎯 실전 예시

### 1. 채팅방 컴포넌트

```tsx
'use client';

import { useEffect, useState } from 'react';
import { useChat } from '@/hooks/use-chat';
import { useChatSSE } from '@/hooks/use-chat-sse';

export default function ChatRoom({ userId, characterId }) {
  const [input, setInput] = useState('');
  const [streamingText, setStreamingText] = useState('');

  const { session, messages, loadMessages, createSession } = useChat();
  const { streaming, createAndStreamTurn } = useChatSSE();

  useEffect(() => {
    // 세션 생성
    createSession({
      mem_no: userId,
      character_idx: characterId,
    }).then((sessionId) => {
      if (sessionId) loadMessages(sessionId);
    });
  }, [userId, characterId]);

  const handleSend = async () => {
    if (!session || !input.trim()) return;

    setStreamingText('');

    await createAndStreamTurn(session.idx, input, {
      onDelta: (data) => {
        setStreamingText((prev) => prev + data.text);
      },
      onDone: () => {
        loadMessages(session.idx);
        setStreamingText('');
      },
    });

    setInput('');
  };

  return (
    <div className="chat-room">
      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role}`}>
            {msg.content}
          </div>
        ))}
        {streamingText && (
          <div className="message assistant">
            {streamingText}
          </div>
        )}
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          disabled={streaming}
        />
        <button onClick={handleSend} disabled={streaming}>
          전송
        </button>
      </div>
    </div>
  );
}
```

### 2. 세션 목록 컴포넌트

```tsx
'use client';

import { useEffect } from 'react';
import { useChatSessions } from '@/hooks/use-chat';

export default function ChatList({ userId }) {
  const { sessions, loading, loadSessions } = useChatSessions(userId);

  useEffect(() => {
    loadSessions(userId, 20);
  }, [userId, loadSessions]);

  if (loading) return <div>로딩 중...</div>;

  return (
    <div className="chat-list">
      {sessions.map((session) => (
        <div key={session.idx} className="chat-item">
          <img src={session.character_avatar} />
          <div>
            <h3>{session.character_name}</h3>
            <p>{session.last_message_preview}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

## 🐛 에러 처리

### Hook에서 에러 처리

```tsx
const { error, clearError } = useChat({
  onError: (errorMessage) => {
    // 커스텀 에러 핸들링
    console.error('채팅 에러:', errorMessage);
    toast.error(errorMessage);
  },
});

// 에러 표시
{error && (
  <div className="error">
    {error}
    <button onClick={clearError}>닫기</button>
  </div>
)}
```

### Try-Catch 패턴

```tsx
try {
  const sessionId = await createSession({
    mem_no: userId,
    character_idx: characterId,
  });

  if (sessionId) {
    await loadMessages(sessionId);
  }
} catch (err) {
  console.error('세션 생성 실패:', err);
}
```

## 🔗 React Query 통합

```tsx
import { useQuery, useMutation } from '@tanstack/react-query';
import { getChatMessages, sendChatMessage } from '@/lib/services/chat-service';

function ChatWithReactQuery({ sessionId }) {
  // 메시지 조회
  const { data: messagesData } = useQuery({
    queryKey: ['chat', 'messages', sessionId],
    queryFn: () => getChatMessages(sessionId),
  });

  // 메시지 전송
  const sendMutation = useMutation({
    mutationFn: (message: string) =>
      sendChatMessage(sessionId, message),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['chat', 'messages', sessionId]
      });
    },
  });

  return <div>{/* UI */}</div>;
}
```

## 📦 전체 파일 목록

| 파일 | 설명 |
|------|------|
| [lib/types/chat.ts](lib/types/chat.ts) | 채팅 타입 정의 |
| [lib/services/chat-service.ts](lib/services/chat-service.ts) | 채팅 서비스 레이어 |
| [hooks/use-chat.ts](hooks/use-chat.ts) | 채팅 관리 Hook |
| [hooks/use-chat-sse.ts](hooks/use-chat-sse.ts) | SSE 스트리밍 Hook |
| [examples/chat-usage.tsx](examples/chat-usage.tsx) | 사용 예시 컴포넌트 |
| [lib/api/client.ts](lib/api/client.ts) | 공용 API 클라이언트 |

## 🚨 주의사항

1. **환경 변수**: `NEXT_PUBLIC_API_URL`을 반드시 설정하세요
2. **SSE 패키지**: 스트리밍 사용 시 `@microsoft/fetch-event-source` 설치 필요
3. **인증**: API 호출 시 자동으로 인증 토큰이 포함됩니다
4. **snake_case**: 백엔드 API는 snake_case를 사용합니다

## 💡 팁

1. **성능 최적화**: React Query와 함께 사용하면 캐싱 효과
2. **타입 안정성**: 모든 함수가 완전한 타입 지원
3. **에러 핸들링**: 각 Hook에서 자체 에러 처리 제공
4. **재사용성**: 서비스 레이어를 직접 호출하여 커스텀 Hook 생성 가능

## 📚 더 알아보기

- [API Client 가이드](lib/api/README.md)
- [사용 예시 코드](examples/chat-usage.tsx)
- [Nuxt 예시 참고](meta-chat-examples/)
