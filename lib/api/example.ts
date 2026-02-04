/**
 * API Client 사용 예시
 *
 * 이 파일은 lib/api/client.ts의 사용 방법을 보여줍니다.
 */

import { apiClient, api, setAuthToken, createApiClient } from './client';
import type { ApiResponse } from './client';

// ============ 타입 정의 예시 ============

interface User {
  id: string;
  email: string;
  name: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

interface PostCreateRequest {
  title: string;
  content: string;
}

interface Post {
  id: string;
  title: string;
  content: string;
  userId: string;
  createdAt: string;
}

// ============ 기본 사용법 ============

/**
 * 예시 1: 기본 GET 요청
 */
export async function getUsers() {
  const response = await apiClient.get<User[]>('/users');

  if (response.success) {
    console.log('Users:', response.data);
    return response.data;
  } else {
    console.error('Error:', response.error);
    throw response.error;
  }
}

/**
 * 예시 2: 파라미터와 함께 GET 요청
 */
export async function getUserById(userId: string) {
  return await apiClient.get<User>(`/users/${userId}`, {
    params: {
      include: 'posts',
      limit: 10,
    },
  });
}

/**
 * 예시 3: POST 요청 (로그인)
 */
export async function login(email: string, password: string) {
  const response = await apiClient.post<LoginResponse, LoginRequest>('/auth/login', {
    email,
    password,
  });

  if (response.success && response.data) {
    // 토큰 저장
    setAuthToken(response.data.token);
    return response.data;
  }

  throw response.error;
}

/**
 * 예시 4: 인증이 필요한 요청
 */
export async function createPost(data: PostCreateRequest) {
  return await apiClient.post<Post, PostCreateRequest>('/posts', data, {
    withAuth: true, // 기본값이 true이므로 생략 가능
  });
}

/**
 * 예시 5: PUT 요청
 */
export async function updatePost(postId: string, data: Partial<Post>) {
  return await apiClient.put<Post>(`/posts/${postId}`, data);
}

/**
 * 예시 6: DELETE 요청
 */
export async function deletePost(postId: string) {
  return await apiClient.delete<{ success: boolean }>(`/posts/${postId}`);
}

/**
 * 예시 7: 파일 업로드
 */
export async function uploadAvatar(file: File) {
  const formData = new FormData();
  formData.append('avatar', file);

  return await apiClient.postFormData<{ url: string }>('/users/avatar', formData);
}

/**
 * 예시 8: api() 헬퍼 함수 사용 (간단한 형태)
 */
export async function getPostsSimple() {
  // 성공한 데이터만 바로 받을 수 있습니다
  const posts = await api(apiClient.get<Post[]>('/posts'));
  return posts; // Post[] 타입
}

// ============ 고급 사용법 ============

/**
 * 예시 9: 리트라이 설정
 */
export async function getCriticalData() {
  return await apiClient.get<unknown>('/critical-endpoint', {
    retry: 3, // 3번 재시도
    retryDelay: 2000, // 2초 대기
    timeout: 10000, // 10초 타임아웃
  });
}

/**
 * 예시 10: 커스텀 헤더
 */
export async function getWithCustomHeaders() {
  return await apiClient.get<unknown>('/data', {
    headers: {
      'X-Custom-Header': 'value',
      'Accept-Language': 'ko-KR',
    },
  });
}

/**
 * 예시 11: 별도의 API 클라이언트 생성
 */
const externalApi = createApiClient({
  baseURL: 'https://external-api.com',
  headers: {
    'X-API-Key': 'your-api-key',
  },
});

export async function getExternalData() {
  return await externalApi.get<unknown>('/data');
}

// ============ 인터셉터 사용 예시 ============

/**
 * 예시 12: 요청 인터셉터 - 모든 요청에 타임스탬프 추가
 */
apiClient.addRequestInterceptor((config) => {
  config.headers = {
    ...config.headers,
    'X-Request-Time': new Date().toISOString(),
  };
  return config;
});

/**
 * 예시 13: 응답 인터셉터 - 응답 로깅
 */
apiClient.addResponseInterceptor((response, data) => {
  console.log('Response received:', {
    status: response.status,
    url: response.url,
  });
  return data;
});

/**
 * 예시 14: 에러 인터셉터 - 전역 에러 처리
 */
apiClient.addErrorInterceptor((error) => {
  // 401 에러 시 로그아웃 처리
  if (error.status === 401) {
    setAuthToken(null);
    // 로그인 페이지로 리다이렉트 등
    console.log('Unauthorized - redirecting to login');
  }

  // 에러 로깅 서비스로 전송
  console.error('API Error:', error);
});

// ============ Next.js Server Actions에서 사용 ============

/**
 * 예시 15: Server Action에서 사용
 */
'use server';

export async function serverActionExample() {
  // 서버 사이드에서는 환경변수를 직접 사용
  const serverApi = createApiClient({
    baseURL: process.env.API_URL, // NEXT_PUBLIC_ 없이 사용
  });

  const response = await serverApi.get<Post[]>('/posts');
  return response.data;
}

// ============ React Query와 함께 사용 ============

/**
 * 예시 16: React Query와 함께 사용
 */
export const postQueries = {
  all: () => ['posts'] as const,
  lists: () => [...postQueries.all(), 'list'] as const,
  list: (filters: string) => [...postQueries.lists(), { filters }] as const,
  details: () => [...postQueries.all(), 'detail'] as const,
  detail: (id: string) => [...postQueries.details(), id] as const,
};

// React Query hook에서 사용
// const { data } = useQuery({
//   queryKey: postQueries.list('all'),
//   queryFn: () => api(apiClient.get<Post[]>('/posts'))
// });

// ============ 에러 처리 패턴 ============

/**
 * 예시 17: Try-catch 패턴
 */
export async function fetchWithErrorHandling() {
  try {
    const users = await api(apiClient.get<User[]>('/users'));
    return { success: true, data: users };
  } catch (error) {
    console.error('Failed to fetch users:', error);
    return { success: false, error };
  }
}

/**
 * 예시 18: 조건부 에러 처리
 */
export async function fetchWithConditionalHandling() {
  const response = await apiClient.get<User[]>('/users');

  if (!response.success) {
    if (response.error?.status === 404) {
      return []; // 404는 빈 배열 반환
    }
    throw response.error; // 다른 에러는 throw
  }

  return response.data || [];
}
