# ToptoonChatBot 마이그레이션 마스터 플랜

> MetaChatBot → ToptoonChatBot 리팩토링 마이그레이션 가이드
> 주니어 개발자가 NestJS를 학습하면서 단계별로 진행

---

## 목차

1. [프로젝트 개요](#1-프로젝트-개요)
2. [기존 프로젝트 분석](#2-기존-프로젝트-분석)
3. [새로운 아키텍처 설계](#3-새로운-아키텍처-설계)
4. [마이그레이션 Phase 별 계획](#4-마이그레이션-phase-별-계획)
5. [학습 로드맵](#5-학습-로드맵)

---

## 1. 프로젝트 개요

### 1.1 마이그레이션 목표

| 목표 | 설명 |
|------|------|
| **학습 중심** | 주니어 개발자가 NestJS를 기초부터 학습 |
| **점진적 이전** | 작은 기능부터 하나씩 마이그레이션 |
| **구조 개선** | 2025년 트렌드에 맞는 아키텍처 적용 |
| **테스트 주도** | 각 기능마다 테스트 작성 필수 |

### 1.2 기술 스택

| 구분 | 기존 (MetaChatBot) | 신규 (ToptoonChatBot) |
|------|-------------------|----------------------|
| Framework | NestJS 11 | NestJS 11 |
| ORM | mysql2 직접 쿼리 | **Prisma** |
| Validation | class-validator | class-validator |
| API 문서 | Swagger | Swagger |
| 인증 | JWT | JWT |
| 캐시 | Redis | Redis |
| 테스트 | Jest | Jest + Supertest |
| AI | LangChain | LangChain |

---

## 2. 기존 프로젝트 분석

### 2.1 기존 도메인 목록

```
MetaChatBot/back/src/modules/
├── controller/          # 컨트롤러만 모음
│   ├── banner/
│   ├── characters/
│   ├── chat/
│   ├── comment/
│   ├── health/
│   ├── login/
│   ├── lorebooks/
│   ├── member/
│   ├── tags/
│   └── worlds/
│
└── service/             # 서비스만 모음
    ├── banner/
    ├── characters/
    ├── chat/
    ├── comment/
    ├── lorebooks/
    ├── member/
    ├── tags/
    └── worlds/
```

### 2.2 기존 구조의 문제점

| 문제 | 설명 | 개선 방향 |
|------|------|----------|
| **분리된 구조** | controller/service가 별도 폴더 | 도메인별 통합 구조 |
| **네이밍 불일치** | `Banner_Service`, `get_data_banner_list` 등 | 일관된 camelCase |
| **Model = Repository** | Model 클래스가 DB 쿼리 담당 | Repository 패턴 명확화 |
| **직접 SQL 쿼리** | mysql2 직접 사용 | Prisma ORM으로 타입 안전성 확보 |
| **모듈 중복 등록** | Controller/Service 모듈 분리 | 단일 Feature 모듈 |

### 2.3 마이그레이션 우선순위

```
난이도: ★☆☆ 쉬움 → ★★★ 어려움

Phase 1: 기초 설정
├── 프로젝트 초기화 ★☆☆
├── Health Check ★☆☆
└── 공통 Response 구조 ★☆☆

Phase 2: 단순 CRUD
├── Banner (조회만) ★☆☆
├── Tags (CRUD) ★★☆
└── Worlds (CRUD) ★★☆

Phase 3: 인증/회원
├── Member (회원 정보) ★★☆
└── Login (JWT 인증) ★★★

Phase 4: 핵심 기능
├── Characters (캐릭터 관리) ★★☆
├── Lorebooks (설정집) ★★☆
└── Comment (댓글) ★★☆

Phase 5: AI 챗봇
└── Chat (LangChain 통합) ★★★
```

---

## 3. 새로운 아키텍처 설계

### 3.1 프로젝트 구조 (Feature-based)

```
ToptoonChatBot/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          # DB 스키마
│   │   └── migrations/            # 마이그레이션 히스토리
│   │
│   ├── src/
│   │   ├── main.ts                # 엔트리 포인트
│   │   ├── app.module.ts          # 루트 모듈
│   │   │
│   │   ├── common/                # 공통 유틸리티
│   │   │   ├── decorators/        # 커스텀 데코레이터
│   │   │   ├── filters/           # 예외 필터
│   │   │   ├── guards/            # 인증/권한 가드
│   │   │   ├── interceptors/      # 인터셉터
│   │   │   ├── pipes/             # 파이프
│   │   │   └── types/             # 공통 타입/인터페이스
│   │   │
│   │   ├── config/                # 설정
│   │   │   ├── app.config.ts
│   │   │   ├── database.config.ts
│   │   │   └── redis.config.ts
│   │   │
│   │   └── modules/               # 도메인 모듈 (Feature-based)
│   │       ├── health/
│   │       │   ├── health.controller.ts
│   │       │   ├── health.module.ts
│   │       │   └── health.controller.spec.ts
│   │       │
│   │       ├── banner/
│   │       │   ├── dto/
│   │       │   │   ├── banner-response.dto.ts
│   │       │   │   └── search-banner.dto.ts
│   │       │   ├── banner.controller.ts
│   │       │   ├── banner.service.ts
│   │       │   ├── banner.repository.ts
│   │       │   ├── banner.module.ts
│   │       │   └── tests/
│   │       │       ├── banner.controller.spec.ts
│   │       │       └── banner.service.spec.ts
│   │       │
│   │       ├── member/
│   │       │   ├── dto/
│   │       │   ├── member.controller.ts
│   │       │   ├── member.service.ts
│   │       │   ├── member.repository.ts
│   │       │   └── member.module.ts
│   │       │
│   │       ├── auth/              # 인증 (기존 login)
│   │       │   ├── dto/
│   │       │   ├── strategies/    # JWT, OAuth 등
│   │       │   ├── auth.controller.ts
│   │       │   ├── auth.service.ts
│   │       │   └── auth.module.ts
│   │       │
│   │       ├── character/
│   │       ├── world/
│   │       ├── lorebook/
│   │       ├── tag/
│   │       ├── comment/
│   │       └── chat/
│   │
│   ├── test/                      # E2E 테스트
│   ├── package.json
│   └── tsconfig.json
│
└── docs/                          # 문서
    ├── MIGRATION_MASTER_PLAN.md
    ├── API_SPEC.md
    └── LEARNING_GUIDE.md
```

### 3.2 계층 구조 (레이어드 아키텍처)

```
┌─────────────────────────────────────────────────────────┐
│                    Controller Layer                      │
│  - HTTP 요청/응답 처리                                    │
│  - DTO 검증                                              │
│  - Swagger 문서화                                        │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                     Service Layer                        │
│  - 비즈니스 로직                                          │
│  - 트랜잭션 관리                                          │
│  - 여러 Repository 조합                                   │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Repository Layer                       │
│  - 데이터 접근 추상화                                      │
│  - Prisma Client 래핑                                    │
│  - 쿼리 최적화                                           │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    Prisma ORM                            │
│  - 타입 안전한 쿼리                                       │
│  - 자동 마이그레이션                                      │
│  - DB 스키마 관리                                        │
└─────────────────────────────────────────────────────────┘
```

### 3.3 네이밍 규칙 (협업 가이드 기반)

| 구분 | 규칙 | 예시 |
|------|------|------|
| 파일명 | kebab-case | `banner.service.ts`, `search-banner.dto.ts` |
| 클래스 | PascalCase | `BannerService`, `SearchBannerDto` |
| 메서드 | camelCase | `findById()`, `createBanner()` |
| 변수 | camelCase | `bannerId`, `createdAt` |
| 상수 | SCREAMING_SNAKE | `MAX_PAGE_SIZE`, `DEFAULT_LIMIT` |
| DB 테이블 | snake_case 복수형 | `banners`, `chat_messages` |
| DB 컬럼 | snake_case | `user_id`, `created_at` |

---

## 4. 마이그레이션 Phase 별 계획

### Phase 1: 프로젝트 초기 설정 (1주차)

#### 학습 목표
- [ ] Node.js 기본 이해
- [ ] NestJS 프로젝트 구조 이해
- [ ] TypeScript 기초

#### 작업 내용
1. **NestJS 프로젝트 생성**
   ```bash
   npm i -g @nestjs/cli
   nest new backend
   ```

2. **필수 패키지 설치**
   ```bash
   npm install @nestjs/config class-validator class-transformer
   npm install @nestjs/swagger
   npm install prisma @prisma/client
   npm install -D @types/node
   ```

3. **Prisma 초기 설정**
   ```bash
   npx prisma init
   ```

4. **공통 Response 구조 구현**
   ```typescript
   // common/types/api-response.type.ts
   export interface ApiResponse<T> {
     success: boolean;
     data: T | null;
     error: ApiError | null;
   }
   ```

5. **Health Check API 구현**
   - `GET /health` - 서버 상태 확인

#### 체크리스트
- [ ] 프로젝트 생성 완료
- [ ] ESLint + Prettier 설정
- [ ] Prisma 연결 테스트
- [ ] Health Check API 동작 확인
- [ ] Swagger UI 접속 확인

---

### Phase 2: 단순 CRUD (2-3주차)

#### 학습 목표
- [ ] NestJS Module/Controller/Service 이해
- [ ] DTO와 Validation
- [ ] Prisma CRUD 작업
- [ ] 단위 테스트 작성

#### 2.1 Banner 모듈 (조회 전용)

**기존 코드 (MetaChatBot)**
```typescript
// 기존: snake_case 메서드명, Model이 Repository 역할
export class Banner_Service {
  async get_data_banner_list(dto: Search_Banner_Dto) {
    return this.data_banner_model.select_list(dto);
  }
}
```

**신규 코드 (ToptoonChatBot)**
```typescript
// 신규: camelCase, 명확한 계층 분리
@Injectable()
export class BannerService {
  constructor(private readonly bannerRepository: BannerRepository) {}

  async findAll(dto: SearchBannerDto): Promise<Banner[]> {
    return this.bannerRepository.findMany(dto);
  }
}
```

#### 2.2 Tags 모듈 (CRUD)

| API | Method | Endpoint | 설명 |
|-----|--------|----------|------|
| 목록 조회 | GET | `/api/tags` | 태그 목록 |
| 단건 조회 | GET | `/api/tags/:id` | 태그 상세 |
| 생성 | POST | `/api/tags` | 태그 생성 |
| 수정 | PATCH | `/api/tags/:id` | 태그 수정 |
| 삭제 | DELETE | `/api/tags/:id` | 태그 삭제 |

#### 2.3 Worlds 모듈 (CRUD)

Tags와 동일한 패턴으로 구현

#### 체크리스트
- [ ] Banner 모듈 구현 및 테스트
- [ ] Tags 모듈 구현 및 테스트
- [ ] Worlds 모듈 구현 및 테스트
- [ ] Swagger 문서 완성

---

### Phase 3: 인증/회원 (4-5주차)

#### 학습 목표
- [ ] JWT 인증 원리 이해
- [ ] NestJS Guards
- [ ] 비밀번호 해싱
- [ ] 쿠키/세션 이해

#### 작업 내용

1. **Auth 모듈** (기존 login 모듈)
   - POST `/api/auth/login` - 로그인
   - POST `/api/auth/logout` - 로그아웃
   - POST `/api/auth/refresh` - 토큰 갱신

2. **Member 모듈**
   - GET `/api/members/me` - 내 정보 조회
   - PATCH `/api/members/me` - 내 정보 수정

3. **Guards 구현**
   - JwtAuthGuard
   - RolesGuard (관리자 권한)

#### 체크리스트
- [ ] JWT 발급/검증 구현
- [ ] 로그인 API 구현
- [ ] 인증 Guard 적용
- [ ] 회원 정보 API 구현
- [ ] E2E 테스트 작성

---

### Phase 4: 핵심 기능 (6-8주차)

#### 4.1 Character 모듈
- AI 캐릭터 CRUD
- 캐릭터 설정 관리

#### 4.2 Lorebook 모듈
- 캐릭터 설정집 관리
- 키워드 기반 컨텍스트

#### 4.3 Comment 모듈
- 댓글 CRUD
- 대댓글 구조

#### 체크리스트
- [ ] Character 모듈 완료
- [ ] Lorebook 모듈 완료
- [ ] Comment 모듈 완료
- [ ] 통합 테스트 작성

---

### Phase 5: AI 챗봇 (9-10주차)

#### 학습 목표
- [ ] LangChain 기초
- [ ] Streaming Response
- [ ] Prompt Engineering

#### 작업 내용
1. **Chat 모듈**
   - POST `/api/chat/messages` - 메시지 전송
   - GET `/api/chat/rooms` - 채팅방 목록
   - GET `/api/chat/rooms/:id/messages` - 메시지 히스토리

2. **AI 통합**
   - LangChain 연동
   - 캐릭터 페르소나 적용
   - Lorebook 컨텍스트 주입

---

## 5. 학습 로드맵

### Week 1-2: 기초
```
📚 학습 자료
├── Node.js 기초 (공식 문서)
├── TypeScript 핸드북
└── NestJS 공식 튜토리얼 (First Steps ~ Controllers)

🛠️ 실습
├── Hello World API 만들기
├── Health Check 구현
└── 첫 번째 테스트 작성
```

### Week 3-4: 데이터베이스
```
📚 학습 자료
├── Prisma 공식 튜토리얼
├── SQL 기초
└── NestJS + Prisma 통합

🛠️ 실습
├── 스키마 정의
├── 마이그레이션 실행
└── CRUD 구현
```

### Week 5-6: 인증
```
📚 학습 자료
├── JWT 원리
├── NestJS Guards
└── 인증/인가 패턴

🛠️ 실습
├── 로그인 구현
├── Guard 적용
└── 보호된 API 만들기
```

### Week 7-10: 심화
```
📚 학습 자료
├── LangChain 문서
├── Streaming 구현
└── 성능 최적화

🛠️ 실습
├── AI 챗봇 구현
├── E2E 테스트
└── 배포 준비
```

---

## 부록

### A. 참고 자료

- [NestJS 공식 문서](https://docs.nestjs.com/)
- [Prisma 공식 문서](https://www.prisma.io/docs)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [LangChain JS 문서](https://js.langchain.com/docs/)

### B. 기존 코드 매핑

| 기존 (MetaChatBot) | 신규 (ToptoonChatBot) |
|-------------------|----------------------|
| `modules/controller/banner/` | `modules/banner/banner.controller.ts` |
| `modules/service/banner/` | `modules/banner/banner.service.ts` |
| `service/banner/model/` | `modules/banner/banner.repository.ts` |
| `core/guard/` | `common/guards/` |
| `core/decorator/` | `common/decorators/` |
| `core/filter/` | `common/filters/` |

### C. 체크포인트

각 Phase 완료 시 확인 사항:

- [ ] 모든 API가 Swagger에 문서화됨
- [ ] 단위 테스트 커버리지 80% 이상
- [ ] E2E 테스트 작성 완료
- [ ] 코드 리뷰 완료
- [ ] 협업 가이드 규칙 준수

---

> 💡 **다음 단계**: Phase 1 프로젝트 초기 설정 시작
>
> 준비가 되면 "Phase 1 시작"이라고 말씀해 주세요!
