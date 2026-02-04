/**
 * API Client - Next.js용 공용 네트워크 통신 모듈
 *
 * 기능:
 * - 타입 안정성
 * - 요청/응답 인터셉터
 * - 에러 핸들링
 * - 자동 토큰 관리
 * - 리트라이 로직
 */

// ============ 타입 정의 ============

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
  status?: number;
}

export interface RequestConfig extends RequestInit {
  baseURL?: string;
  params?: Record<string, string | number | boolean>;
  timeout?: number;
  retry?: number;
  retryDelay?: number;
  withAuth?: boolean;
}

export type RequestInterceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>;
export type ResponseInterceptor = <T>(response: Response, data: T) => T | Promise<T>;
export type ErrorInterceptor = (error: ApiError) => void | Promise<void>;

// ============ API Client 클래스 ============

class ApiClient {
  private baseURL: string;
  private defaultHeaders: HeadersInit;
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];
  private errorInterceptors: ErrorInterceptor[] = [];

  constructor(config?: { baseURL?: string; headers?: HeadersInit }) {
    this.baseURL = config?.baseURL || process.env.NEXT_PUBLIC_API_URL || '';
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      ...config?.headers,
    };
  }

  /**
   * 요청 인터셉터 추가
   */
  addRequestInterceptor(interceptor: RequestInterceptor) {
    this.requestInterceptors.push(interceptor);
  }

  /**
   * 응답 인터셉터 추가
   */
  addResponseInterceptor(interceptor: ResponseInterceptor) {
    this.responseInterceptors.push(interceptor);
  }

  /**
   * 에러 인터셉터 추가
   */
  addErrorInterceptor(interceptor: ErrorInterceptor) {
    this.errorInterceptors.push(interceptor);
  }

  /**
   * URL과 파라미터 조합
   */
  private buildURL(endpoint: string, params?: Record<string, string | number | boolean>): string {
    const url = new URL(endpoint, this.baseURL);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value));
      });
    }

    return url.toString();
  }

  /**
   * 요청 설정 병합
   */
  private async mergeConfig(config: RequestConfig): Promise<RequestInit> {
    let finalConfig = { ...config };

    // 요청 인터셉터 실행
    for (const interceptor of this.requestInterceptors) {
      finalConfig = await interceptor(finalConfig);
    }

    return {
      ...finalConfig,
      headers: {
        ...this.defaultHeaders,
        ...finalConfig.headers,
      },
    };
  }

  /**
   * 에러 처리
   */
  private async handleError(error: unknown): Promise<never> {
    const apiError: ApiError = this.normalizeError(error);

    // 에러 인터셉터 실행
    for (const interceptor of this.errorInterceptors) {
      await interceptor(apiError);
    }

    throw apiError;
  }

  /**
   * 에러 정규화
   */
  private normalizeError(error: unknown): ApiError {
    if (error instanceof Response) {
      return {
        code: 'HTTP_ERROR',
        message: error.statusText || 'Request failed',
        status: error.status,
      };
    }

    if (error instanceof Error) {
      return {
        code: 'NETWORK_ERROR',
        message: error.message,
      };
    }

    return {
      code: 'UNKNOWN_ERROR',
      message: 'An unknown error occurred',
      details: error,
    };
  }

  /**
   * 타임아웃 처리
   */
  private withTimeout(promise: Promise<Response>, timeout: number): Promise<Response> {
    return Promise.race([
      promise,
      new Promise<Response>((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout')), timeout)
      ),
    ]);
  }

  /**
   * 리트라이 로직
   */
  private async withRetry<T>(
    fn: () => Promise<T>,
    retries: number,
    delay: number
  ): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      if (retries <= 0) throw error;

      await new Promise(resolve => setTimeout(resolve, delay));
      return this.withRetry(fn, retries - 1, delay);
    }
  }

  /**
   * 핵심 요청 메서드
   */
  private async request<T>(
    endpoint: string,
    config: RequestConfig = {}
  ): Promise<ApiResponse<T>> {
    const {
      params,
      timeout = 30000,
      retry = 0,
      retryDelay = 1000,
      baseURL = this.baseURL,
      ...fetchConfig
    } = config;

    try {
      const requestFn = async () => {
        const url = this.buildURL(endpoint, params);
        const mergedConfig = await this.mergeConfig(fetchConfig);

        const fetchPromise = fetch(url, mergedConfig);
        const response = timeout
          ? await this.withTimeout(fetchPromise, timeout)
          : await fetchPromise;

        if (!response.ok) {
          throw response;
        }

        // 응답 파싱
        const contentType = response.headers.get('content-type');
        let data: T;

        if (contentType?.includes('application/json')) {
          data = await response.json();
        } else {
          data = (await response.text()) as T;
        }

        // 응답 인터셉터 실행
        for (const interceptor of this.responseInterceptors) {
          data = await interceptor(response, data);
        }

        return {
          success: true,
          data,
        };
      };

      if (retry > 0) {
        return await this.withRetry(requestFn, retry, retryDelay);
      }

      return await requestFn();
    } catch (error) {
      return await this.handleError(error);
    }
  }

  /**
   * GET 요청
   */
  async get<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...config, method: 'GET' });
  }

  /**
   * POST 요청
   */
  async post<T, D = unknown>(
    endpoint: string,
    data?: D,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  /**
   * PUT 요청
   */
  async put<T, D = unknown>(
    endpoint: string,
    data?: D,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  /**
   * PATCH 요청
   */
  async patch<T, D = unknown>(
    endpoint: string,
    data?: D,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  /**
   * DELETE 요청
   */
  async delete<T>(endpoint: string, config?: RequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...config, method: 'DELETE' });
  }

  /**
   * FormData 전송 (파일 업로드 등)
   */
  async postFormData<T>(
    endpoint: string,
    formData: FormData,
    config?: RequestConfig
  ): Promise<ApiResponse<T>> {
    const headers = { ...config?.headers };
    // FormData는 브라우저가 자동으로 Content-Type을 설정
    delete (headers as Record<string, unknown>)['Content-Type'];

    return this.request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: formData,
      headers,
    });
  }
}

// ============ 싱글톤 인스턴스 생성 ============

export const apiClient = new ApiClient();

// ============ 인증 토큰 관리 ============

let authToken: string | null = null;

export const setAuthToken = (token: string | null) => {
  authToken = token;
};

export const getAuthToken = (): string | null => {
  return authToken;
};

// 자동 인증 헤더 추가 인터셉터
apiClient.addRequestInterceptor((config) => {
  if (config.withAuth !== false && authToken) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${authToken}`,
    };
  }
  return config;
});

// ============ 편의 함수들 ============

/**
 * API 래퍼 함수 - 성공 데이터만 추출
 */
export async function api<T>(
  request: Promise<ApiResponse<T>>
): Promise<T> {
  const response = await request;

  if (!response.success || !response.data) {
    throw response.error || new Error('Request failed');
  }

  return response.data;
}

/**
 * 커스텀 API 클라이언트 생성
 */
export function createApiClient(config?: { baseURL?: string; headers?: HeadersInit }) {
  return new ApiClient(config);
}

export default apiClient;
