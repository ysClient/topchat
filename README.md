# ToptoonChatBot

> MetaChatBot → ToptoonChatBot 리팩토링 프로젝트
> AI 캐릭터 채팅 서비스를 위한 풀스택 애플리케이션

## 📋 프로젝트 개요

이 프로젝트는 기존 MetaChatBot을 개선하여 ToptoonChatBot으로 마이그레이션하는 프로젝트입니다.

- **Frontend**: Next.js 16 + React 19 + TypeScript
- **Backend**: NestJS 11 + Prisma + MySQL
- **AI**: LangChain 기반 캐릭터 AI 챗봇

## 🌟 주요 기능

### 🎭 캐릭터 탐색
- 실시간/주간/월간 랭킹 시스템
- 태그 기반 캐릭터 검색 및 필터링
- 캐릭터 상세 정보 및 프리뷰

### 💬 실시간 채팅
- SSE(Server-Sent Events) 기반 실시간 스트리밍 채팅
- 구조화된 응답 (나레이션, 대화, 선택지)
- 채팅 세션 관리 및 히스토리
- 게임 변수 상태 관리

### 👤 사용자 프로필
- 프리미엄 멤버십 관리
- 채팅 통계 및 히스토리
- 즐겨찾기 캐릭터 관리

### 🎨 UI/UX
- 다크 모드 지원
- 반응형 디자인 (모바일/태블릿/데스크톱)
- 부드러운 애니메이션 및 트랜지션
- Radix UI 기반 접근성 중심 컴포넌트

## 🛠 기술 스택

### Frontend
| 구분 | 기술 | 설명 |
|------|------|------|
| **Framework** | Next.js 16.1.6 | React 프레임워크 |
| **UI Library** | React 19.2.3 | UI 라이브러리 |
| **Language** | TypeScript 5 | 타입 안정성 |
| **Styling** | Tailwind CSS 4 | 유틸리티 CSS |
| **Animation** | Framer Motion 12 | 애니메이션 |
| **Components** | Radix UI | 접근성 중심 컴포넌트 |
| **Icons** | Lucide React | 아이콘 |
| **Theme** | next-themes | 다크 모드 |
| **Notifications** | Sonner | 토스트 알림 |

### Backend
| 구분 | 기술 | 설명 |
|------|------|------|
| **Framework** | NestJS 11 | Node.js 프레임워크 |
| **ORM** | Prisma | 타입 안전한 ORM |
| **Database** | MySQL | 관계형 데이터베이스 |
| **Validation** | class-validator | DTO 검증 |
| **Auth** | JWT | 인증/인가 |
| **Cache** | Redis | 캐싱 |
| **AI** | LangChain | AI 챗봇 엔진 |
| **API Docs** | Swagger | API 문서화 |
| **Test** | Jest + Supertest | 테스트 프레임워크 |

### API Communication
- **Custom API Client** - 타입 안전한 HTTP 클라이언트
- **SSE (Server-Sent Events)** - 실시간 스트리밍
- **@microsoft/fetch-event-source** - SSE 클라이언트 라이브러리

## 📦 시작하기

### 필수 요구사항

- Node.js 20.x 이상
- npm, yarn, pnpm 중 하나

### 설치

```bash
# 저장소 클론
git clone <repository-url>
cd chat-frontend

# 의존성 설치
npm install

# SSE 스트리밍을 위한 추가 패키지 설치
npm install @microsoft/fetch-event-source
```

### 환경 변수 설정

`.env.local` 파일을 생성하고 다음 내용을 추가하세요:

```bash
# API Base URL
NEXT_PUBLIC_API_URL=https://your-api-url.com

# 서버 사이드 전용 (NEXT_PUBLIC_ 없이)
API_URL=https://your-api-url.com
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start
```

## 📁 프로젝트 구조

### Frontend 구조

```
chat-frontend/
├── app/                        # Next.js App Router
│   ├── (main)/                # 메인 레이아웃 그룹
│   │   ├── chats/             # 채팅 목록 페이지
│   │   ├── explore/           # 캐릭터 탐색 페이지
│   │   └── profile/           # 프로필 페이지
│   ├── globals.css            # 글로벌 스타일
│   └── layout.tsx             # 루트 레이아웃
│
├── components/                # React 컴포넌트
│   ├── character-card.tsx     # 캐릭터 카드
│   ├── hero-banner.tsx        # 히어로 배너
│   ├── mobile-bottom-bar.tsx  # 모바일 하단 네비게이션
│   ├── chats/                 # 채팅 관련 컴포넌트
│   ├── profile/               # 프로필 관련 컴포넌트
│   └── ui/                    # 재사용 가능한 UI 컴포넌트
│
├── hooks/                     # Custom React Hooks
│   ├── use-chat.ts            # 채팅 관리 훅
│   ├── use-chat-sse.ts        # SSE 스트리밍 훅
│   └── use-mobile.ts          # 모바일 감지 훅
│
├── lib/                       # 유틸리티 및 라이브러리
│   ├── api/                   # API 클라이언트
│   │   ├── client.ts          # 공용 API 클라이언트
│   │   ├── example.ts         # 사용 예시
│   │   └── README.md          # API 클라이언트 가이드
│   │
│   ├── services/              # 서비스 레이어
│   │   └── chat-service.ts    # 채팅 서비스
│   │
│   ├── types/                 # TypeScript 타입 정의
│   │   └── chat.ts            # 채팅 타입
│   │
│   ├── mock/                  # Mock 데이터
│   └── utils.ts               # 유틸리티 함수
│
├── examples/                  # 사용 예시 코드
│   └── chat-usage.tsx         # 채팅 API 사용 예시
│
├── meta-chat-examples/        # 메타크래프트 참고 자료
│   ├── chat.d.ts              # 타입 정의
│   ├── useChat.ts             # Nuxt 채팅 훅 예시
│   └── useChatSse.ts          # Nuxt SSE 훅 예시
│
├── MIGRATION_MASTER_PLAN.md  # 백엔드 마이그레이션 가이드
└── public/                    # 정적 파일
```

### Backend 구조 (참고)

백엔드는 Feature-based 아키텍처를 사용합니다:

```
backend/
├── prisma/
│   ├── schema.prisma          # DB 스키마
│   └── migrations/            # 마이그레이션
│
├── src/
│   ├── common/                # 공통 유틸리티
│   │   ├── decorators/        # 커스텀 데코레이터
│   │   ├── filters/           # 예외 필터
│   │   ├── guards/            # 인증/권한 가드
│   │   └── types/             # 공통 타입
│   │
│   ├── config/                # 설정
│   │   ├── database.config.ts
│   │   └── redis.config.ts
│   │
│   └── modules/               # 도메인 모듈
│       ├── auth/              # 인증
│       ├── member/            # 회원
│       ├── character/         # 캐릭터
│       ├── chat/              # 채팅
│       ├── lorebook/          # 설정집
│       ├── tag/               # 태그
│       ├── world/             # 월드
│       ├── comment/           # 댓글
│       └── banner/            # 배너
```

자세한 내용은 [MIGRATION_MASTER_PLAN.md](MIGRATION_MASTER_PLAN.md)를 참고하세요.

## 🔌 API 명세

### Backend API 엔드포인트

#### 인증 (Auth)
| Method | Endpoint | 설명 |
|--------|----------|------|
| POST | `/api/auth/login` | 로그인 |
| POST | `/api/auth/logout` | 로그아웃 |
| POST | `/api/auth/refresh` | 토큰 갱신 |

#### 회원 (Member)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/members/me` | 내 정보 조회 |
| PATCH | `/api/members/me` | 내 정보 수정 |

#### 캐릭터 (Character)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/characters` | 캐릭터 목록 |
| GET | `/api/characters/:id` | 캐릭터 상세 |
| POST | `/api/characters` | 캐릭터 생성 |
| PATCH | `/api/characters/:id` | 캐릭터 수정 |
| DELETE | `/api/characters/:id` | 캐릭터 삭제 |

#### 채팅 (Chat)
| Method | Endpoint | 설명 |
|--------|----------|------|
| POST | `/v1/chat/sessions` | 세션 생성 |
| GET | `/v1/chat/sessions` | 세션 목록 |
| GET | `/v1/chat/sessions/:id` | 세션 조회 |
| GET | `/v1/chat/sessions/:id/messages` | 메시지 목록 |
| POST | `/v1/chat/sessions/:id/messages` | 메시지 전송 |
| GET | `/v1/chat/sessions/:id/variables` | 변수 상태 조회 |
| POST | `/v1/chat/sessions/:id/turns` | 턴 생성 (SSE용) |
| POST | `/v1/chat/turns/:id/stream` | 기본 스트리밍 |
| POST | `/v1/chat/turns/:id/stream-structured` | 구조화된 스트리밍 |

#### 태그 (Tag)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/tags` | 태그 목록 |
| GET | `/api/tags/:id` | 태그 상세 |
| POST | `/api/tags` | 태그 생성 |
| PATCH | `/api/tags/:id` | 태그 수정 |
| DELETE | `/api/tags/:id` | 태그 삭제 |

#### 월드 (World)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/worlds` | 월드 목록 |
| GET | `/api/worlds/:id` | 월드 상세 |
| POST | `/api/worlds` | 월드 생성 |
| PATCH | `/api/worlds/:id` | 월드 수정 |
| DELETE | `/api/worlds/:id` | 월드 삭제 |

#### 로어북 (Lorebook)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/lorebooks` | 로어북 목록 |
| GET | `/api/lorebooks/:id` | 로어북 상세 |
| POST | `/api/lorebooks` | 로어북 생성 |
| PATCH | `/api/lorebooks/:id` | 로어북 수정 |
| DELETE | `/api/lorebooks/:id` | 로어북 삭제 |

#### 댓글 (Comment)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/comments` | 댓글 목록 |
| POST | `/api/comments` | 댓글 생성 |
| PATCH | `/api/comments/:id` | 댓글 수정 |
| DELETE | `/api/comments/:id` | 댓글 삭제 |

#### 배너 (Banner)
| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/banners` | 배너 목록 |

### API 응답 형식

모든 API는 다음과 같은 통일된 응답 구조를 사용합니다:

```typescript
{
  "ok": boolean,      // 성공 여부
  "data": T,          // 응답 데이터 (성공 시)
  "message": string   // 에러 메시지 (실패 시)
}
```

## 📚 주요 기능 가이드

### 채팅 API
채팅 기능의 상세한 사용 방법은 별도 문서를 참고하세요:

📖 **[채팅 API 완전 가이드](https://github.com/toptoon-developers/chat-frontend/blob/main/CHAT_API_README.md)**

주요 내용:
- 채팅 세션 관리
- SSE 실시간 스트리밍
- React Hook 사용법
- 타입 정의 및 변환
- 실전 예시 코드

### Backend 개발 가이드
백엔드 마이그레이션 및 개발 가이드:

📖 **[마이그레이션 마스터 플랜](MIGRATION_MASTER_PLAN.md)**

주요 내용:
- Phase별 마이그레이션 계획
- NestJS 학습 로드맵
- 아키텍처 설계
- 테스트 전략

### API 클라이언트
공용 네트워크 모듈 사용법:

```typescript
import { apiClient, api } from '@/lib/api/client';

// 기본 사용
const users = await api(apiClient.get<User[]>('/users'));

// POST 요청
const result = await apiClient.post<Response>('/api/data', {
  name: 'test'
});
```

자세한 내용은 [lib/api/README.md](lib/api/README.md)를 참고하세요.

### 채팅 Hook 사용

```typescript
import { useChat } from '@/hooks/use-chat';
import { useChatSSE } from '@/hooks/use-chat-sse';

// 일반 채팅 관리
const { createSession, messages, sendMessage } = useChat();

// SSE 스트리밍
const { streaming, createAndStreamTurn } = useChatSSE();
```

## 🎨 컴포넌트 개발

### UI 컴포넌트 생성

shadcn UI와 Tailwind CSS를 사용하여 컴포넌트를 생성합니다:

```typescript
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';

export function MyComponent() {
  return (
    <Dialog>
      <Button>클릭</Button>
    </Dialog>
  );
}
```

### 다크 모드

`next-themes`를 사용한 다크 모드 지원:

```typescript
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      테마 변경
    </button>
  );
}
```

## 🔧 개발 가이드

### 코드 스타일

- **ESLint**: TypeScript 린팅 비활성화됨 (개발 편의성)
- **Prettier**: 자동 포맷팅 권장
- **네이밍 규칙**:
  - Frontend 코드: camelCase (변수, 함수, 메서드)
  - Backend API 요청/응답: snake_case (mem_no, character_idx 등)
  - 타입 변환: normalize/denormalize 함수 사용

### Backend API 연동

현재 Frontend는 Backend API 명세와 완벽하게 호환됩니다:

- ✅ 모든 Chat API 엔드포인트 일치
- ✅ 요청 데이터 snake_case 형식
- ✅ 응답 데이터 `{ok, data, message}` 형식
- ✅ 타입 안정성 보장

자세한 검증 내역은 [API_VALIDATION.md](API_VALIDATION.md)를 참고하세요.

### 타입 정의

모든 API 응답과 요청은 타입이 정의되어 있습니다:

```typescript
import type { ChatAPI } from '@/lib/types/chat';

// 백엔드 API 타입 (snake_case)
const session: ChatAPI.Session = { ... };

// 클라이언트 타입 (camelCase)
import { ChatSession } from '@/lib/types/chat';
const session: ChatSession = { ... };
```

### 계층 구조

```
UI Components
    ↓
React Hooks
    ↓
Service Layer
    ↓
API Client
    ↓
Backend API
```

### 환경 변수

배포 시 다음 환경 변수를 설정하세요:
- `NEXT_PUBLIC_API_URL`: API 서버 URL
- `API_URL`: 서버 사이드 API URL

## 📝 참고 자료

### 공식 문서
- [Next.js 문서](https://nextjs.org/docs)
- [React 문서](https://react.dev)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [Radix UI 문서](https://www.radix-ui.com)

### 내부 가이드
- [채팅 API 가이드](https://github.com/toptoon-developers/chat-frontend/blob/main/CHAT_API_README.md)
- [마이그레이션 마스터 플랜](MIGRATION_MASTER_PLAN.md) - Backend 개발 가이드
- [API 검증 보고서](API_VALIDATION.md) - Frontend/Backend API 호환성 검증
- [API 클라이언트 가이드](lib/api/README.md)
- [사용 예시 코드](examples/chat-usage.tsx)

### 참고 예시
- [메타크래프트 Nuxt 예시](meta-chat-examples/) - Nuxt 기반 채팅 구현 참고

5. Pull Request 생성

## 📄 라이선스

이 프로젝트는 비공개 프로젝트입니다.

## 📞 문의

문제가 발생하거나 질문이 있으시면 이슈를 생성해주세요.

---

Made with ❤️ by TopCo Team
