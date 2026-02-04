# API Client - Next.js 공용 네트워크 모듈

Next.js 프로젝트에서 사용할 수 있는 타입 안전한 API 통신 레이어입니다.

## 주요 기능

- ✅ **타입 안정성**: TypeScript 완전 지원
- ✅ **인터셉터**: 요청/응답/에러 인터셉터
- ✅ **자동 인증**: Bearer 토큰 자동 관리
- ✅ **에러 처리**: 통합된 에러 핸들링
- ✅ **리트라이**: 자동 재시도 기능
- ✅ **타임아웃**: 요청 타임아웃 설정
- ✅ **FormData**: 파일 업로드 지원

## 설치

별도 설치 없이 바로 사용 가능합니다. (fetch API 사용)

## 환경 설정

`.env.local` 파일에 API URL을 설정하세요:

```bash
NEXT_PUBLIC_API_URL=https://api.example.com
```

## 기본 사용법

### 1. GET 요청

```typescript
import { apiClient, api } from '@/lib/api/client';

// 방법 1: 전체 응답 받기
const response = await apiClient.get<User[]>('/users');
if (response.success) {
  console.log(response.data);
}

// 방법 2: 데이터만 받기 (추천)
const users = await api(apiClient.get<User[]>('/users'));
console.log(users); // User[] 타입
```

### 2. POST 요청

```typescript
import { apiClient } from '@/lib/api/client';

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

const response = await apiClient.post<LoginResponse, LoginRequest>(
  '/auth/login',
  { email: 'user@example.com', password: 'password' }
);
```

### 3. 인증이 필요한 요청

```typescript
import { setAuthToken, apiClient } from '@/lib/api/client';

// 토큰 설정
setAuthToken('your-jwt-token');

// 이후 모든 요청에 자동으로 Authorization 헤더가 추가됩니다
const posts = await api(apiClient.get<Post[]>('/posts'));
```

### 4. 파일 업로드

```typescript
import { apiClient } from '@/lib/api/client';

const formData = new FormData();
formData.append('file', file);
formData.append('description', 'My file');

const response = await apiClient.postFormData<{ url: string }>(
  '/upload',
  formData
);
```

### 5. 쿼리 파라미터

```typescript
const response = await apiClient.get<User>(`/users/${userId}`, {
  params: {
    include: 'posts',
    limit: 10,
    active: true,
  },
});
// 요청: GET /users/123?include=posts&limit=10&active=true
```

## 고급 기능

### 리트라이 & 타임아웃

```typescript
const response = await apiClient.get<Data>('/critical-data', {
  retry: 3,           // 3번 재시도
  retryDelay: 2000,   // 2초 대기
  timeout: 10000,     // 10초 타임아웃
});
```

### 커스텀 헤더

```typescript
const response = await apiClient.get<Data>('/data', {
  headers: {
    'X-Custom-Header': 'value',
    'Accept-Language': 'ko-KR',
  },
});
```

### 요청 인터셉터

```typescript
import { apiClient } from '@/lib/api/client';

apiClient.addRequestInterceptor((config) => {
  // 모든 요청에 타임스탬프 추가
  config.headers = {
    ...config.headers,
    'X-Request-Time': new Date().toISOString(),
  };
  return config;
});
```

### 응답 인터셉터

```typescript
apiClient.addResponseInterceptor((response, data) => {
  // 응답 데이터 변환 또는 로깅
  console.log('API Response:', response.status);
  return data;
});
```

### 에러 인터셉터

```typescript
apiClient.addErrorInterceptor((error) => {
  // 전역 에러 처리
  if (error.status === 401) {
    // 로그아웃 처리
    setAuthToken(null);
    window.location.href = '/login';
  }

  // 에러 로깅
  console.error('API Error:', error);
});
```

### 별도 API 클라이언트 생성

```typescript
import { createApiClient } from '@/lib/api/client';

const externalApi = createApiClient({
  baseURL: 'https://external-api.com',
  headers: {
    'X-API-Key': 'your-api-key',
  },
});

const data = await externalApi.get<Data>('/endpoint');
```

## Next.js에서 사용하기

### Client Component

```typescript
'use client';

import { useEffect, useState } from 'react';
import { apiClient, api } from '@/lib/api/client';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const data = await api(apiClient.get<User[]>('/users'));
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      }
    }

    fetchUsers();
  }, []);

  return <div>{/* 렌더링 */}</div>;
}
```

### Server Component

```typescript
import { api, createApiClient } from '@/lib/api/client';

// 서버 사이드에서는 별도 클라이언트 생성 권장
const serverApi = createApiClient({
  baseURL: process.env.API_URL, // NEXT_PUBLIC_ 없이 사용
});

export default async function UsersPage() {
  const users = await api(serverApi.get<User[]>('/users'));

  return <div>{/* 렌더링 */}</div>;
}
```

### Server Action

```typescript
'use server';

import { api, createApiClient } from '@/lib/api/client';

export async function createPost(formData: FormData) {
  const serverApi = createApiClient({
    baseURL: process.env.API_URL,
  });

  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  const post = await api(
    serverApi.post<Post>('/posts', { title, content })
  );

  return post;
}
```

### React Query 통합

```typescript
'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { apiClient, api } from '@/lib/api/client';

// Query
export function useUsers() {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => api(apiClient.get<User[]>('/users')),
  });
}

// Mutation
export function useCreatePost() {
  return useMutation({
    mutationFn: (data: PostCreateRequest) =>
      api(apiClient.post<Post>('/posts', data)),
  });
}
```

## API 응답 형식

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
}

interface ApiError {
  code: string;
  message: string;
  details?: unknown;
  status?: number;
}
```

## 에러 처리 패턴

### Try-Catch 패턴

```typescript
try {
  const users = await api(apiClient.get<User[]>('/users'));
  return { success: true, data: users };
} catch (error) {
  console.error('Failed to fetch users:', error);
  return { success: false, error };
}
```

### 조건부 처리 패턴

```typescript
const response = await apiClient.get<User[]>('/users');

if (!response.success) {
  if (response.error?.status === 404) {
    return []; // 404는 빈 배열 반환
  }
  throw response.error; // 다른 에러는 throw
}

return response.data || [];
```

## 파일 구조

```
lib/api/
├── client.ts      # 메인 API 클라이언트
├── example.ts     # 사용 예시
└── README.md      # 이 문서
```

## 타입 정의 팁

API 응답 타입은 별도 파일로 관리하는 것을 권장합니다:

```typescript
// lib/types/api.ts
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  userId: string;
}

// 사용
import type { User } from '@/lib/types/api';
import { apiClient, api } from '@/lib/api/client';

const users = await api(apiClient.get<User[]>('/users'));
```

## 참고사항

- 모든 요청은 기본적으로 인증 헤더가 추가됩니다 (`withAuth: true`)
- 인증이 필요없는 요청은 `withAuth: false` 옵션 추가
- 타임아웃 기본값: 30초
- Content-Type 기본값: application/json
