/**
 * Chat Service Layer
 * 채팅 관련 비즈니스 로직과 API 통신을 담당하는 서비스 레이어
 */

import { apiClient, api } from '@/lib/api/client';
import type { ChatAPI } from '@/lib/types/chat';

/**
 * 채팅 세션 생성
 */
export async function createChatSession(
  request: ChatAPI.CreateSessionRequest
): Promise<ChatAPI.CreateSessionResponse> {
  try {
    const response = await apiClient.post<ChatAPI.CreateSessionResponse>(
      '/v1/chat/sessions',
      {
        mem_no: request.mem_no,
        character_idx: request.character_idx,
        start_idx: request.start_idx,
        model: request.model,
      }
    );

    if (!response.success || !response.data) {
      return {
        ok: false,
        session_idx: undefined,
        message: response.error?.message || '세션 생성에 실패했습니다.',
      };
    }

    const data = response.data;

    // snake_case 또는 camelCase 모두 처리
    return {
      ...data,
      session_idx: data.session_idx ?? data.sessionIdx,
    };
  } catch (error) {
    console.error('Failed to create session:', error);
    return {
      ok: false,
      session_idx: undefined,
      message: '세션 생성 중 오류가 발생했습니다.',
    };
  }
}

/**
 * 채팅 세션 조회
 */
export async function getChatSession(
  sessionId: string | number
): Promise<ChatAPI.GetSessionResponse> {
  try {
    const response = await apiClient.get<ChatAPI.GetSessionResponse>(
      `/v1/chat/sessions/${sessionId}`
    );

    if (!response.success || !response.data) {
      return {
        ok: false,
        session: undefined,
        message: response.error?.message || '세션을 불러오는데 실패했습니다.',
      };
    }

    return response.data;
  } catch (error) {
    console.error('Failed to get session:', error);
    return {
      ok: false,
      session: undefined,
      message: '세션 조회 중 오류가 발생했습니다.',
    };
  }
}

/**
 * 세션의 메시지 목록 조회
 */
export async function getChatMessages(
  sessionId: string | number
): Promise<ChatAPI.GetMessagesResponse> {
  try {
    const response = await apiClient.get<ChatAPI.GetMessagesResponse>(
      `/v1/chat/sessions/${sessionId}/messages`
    );

    if (!response.success || !response.data) {
      return {
        ok: false,
        messages: [],
        message: response.error?.message || '메시지 목록을 불러오는데 실패했습니다.',
      };
    }

    return response.data;
  } catch (error) {
    console.error('Failed to get messages:', error);
    return {
      ok: false,
      messages: [],
      message: '메시지 조회 중 오류가 발생했습니다.',
    };
  }
}

/**
 * 세션의 변수 상태 조회
 */
export async function getChatVariables(
  sessionId: string | number
): Promise<ChatAPI.GetVariablesResponse> {
  try {
    const response = await apiClient.get<ChatAPI.GetVariablesResponse>(
      `/v1/chat/sessions/${sessionId}/variables`
    );

    if (!response.success || !response.data) {
      return {
        ok: false,
        variables: [],
        message: response.error?.message || '변수 상태를 불러오는데 실패했습니다.',
      };
    }

    return response.data;
  } catch (error) {
    console.error('Failed to get variables:', error);
    return {
      ok: false,
      variables: [],
      message: '변수 조회 중 오류가 발생했습니다.',
    };
  }
}

/**
 * 사용자의 채팅 세션 목록 조회
 */
export async function getChatSessions(
  memNo: number,
  limit?: number
): Promise<ChatAPI.GetSessionsResponse> {
  try {
    const response = await apiClient.get<ChatAPI.GetSessionsResponse>(
      '/v1/chat/sessions',
      {
        params: {
          mem_no: memNo,
          ...(limit && { limit }),
        },
      }
    );

    if (!response.success || !response.data) {
      return {
        ok: false,
        sessions: [],
        message: response.error?.message || '세션 목록을 불러오는데 실패했습니다.',
      };
    }

    return response.data;
  } catch (error) {
    console.error('Failed to get sessions:', error);
    return {
      ok: false,
      sessions: [],
      message: '세션 목록 조회 중 오류가 발생했습니다.',
    };
  }
}

/**
 * 메시지 전송 (일반 응답)
 */
export async function sendChatMessage(
  sessionId: string | number,
  message: string
): Promise<ChatAPI.SendMessageResponse> {
  try {
    const response = await apiClient.post<ChatAPI.SendMessageResponse>(
      `/v1/chat/sessions/${sessionId}/messages`,
      { message }
    );

    if (!response.success || !response.data) {
      return {
        ok: false,
        message: response.error?.message || '메시지 전송에 실패했습니다.',
      };
    }

    return response.data;
  } catch (error) {
    console.error('Failed to send message:', error);
    return {
      ok: false,
      message: '메시지 전송 중 오류가 발생했습니다.',
    };
  }
}

/**
 * 턴 생성 (SSE 스트리밍용)
 */
export async function createChatTurn(
  sessionId: number,
  userText: string
): Promise<ChatAPI.CreateTurnResponse> {
  try {
    const response = await apiClient.post<ChatAPI.CreateTurnResponse>(
      `/v1/chat/sessions/${sessionId}/turns`,
      { userText }
    );

    if (!response.success || !response.data) {
      throw new Error(response.error?.message || '턴 생성에 실패했습니다.');
    }

    return response.data;
  } catch (error) {
    console.error('Failed to create turn:', error);
    throw error;
  }
}

/**
 * SSE 스트리밍을 위한 네이티브 fetch 호출
 * (apiClient는 JSON 파싱을 하므로 SSE에는 직접 fetch 사용)
 */
export async function getStreamResponse(
  endpoint: string,
  options?: RequestInit
): Promise<Response> {
  const baseURL = process.env.NEXT_PUBLIC_API_URL || '';
  const url = `${baseURL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response;
}

// ============ 편의 함수들 ============

/**
 * 세션 생성 후 즉시 메시지와 변수 로드
 */
export async function createAndInitializeSession(
  request: ChatAPI.CreateSessionRequest
): Promise<{
  success: boolean;
  sessionId?: number;
  session?: ChatAPI.Session;
  messages?: ChatAPI.Message[];
  variables?: ChatAPI.Variable[];
  error?: string;
}> {
  const sessionResult = await createChatSession(request);

  if (!sessionResult.ok || !sessionResult.session_idx) {
    return {
      success: false,
      error: sessionResult.message,
    };
  }

  const sessionId = sessionResult.session_idx;

  // 병렬로 세션 정보, 메시지, 변수 로드
  const [session, messages, variables] = await Promise.all([
    getChatSession(sessionId),
    getChatMessages(sessionId),
    getChatVariables(sessionId),
  ]);

  return {
    success: true,
    sessionId,
    session: session.session,
    messages: messages.messages || [],
    variables: variables.variables || [],
  };
}

/**
 * 세션 전체 데이터 로드 (세션, 메시지, 변수)
 */
export async function loadFullSession(sessionId: string | number): Promise<{
  success: boolean;
  session?: ChatAPI.Session;
  messages: ChatAPI.Message[];
  variables: ChatAPI.Variable[];
  error?: string;
}> {
  const [session, messages, variables] = await Promise.all([
    getChatSession(sessionId),
    getChatMessages(sessionId),
    getChatVariables(sessionId),
  ]);

  if (!session.ok) {
    return {
      success: false,
      messages: [],
      variables: [],
      error: session.message,
    };
  }

  return {
    success: true,
    session: session.session,
    messages: messages.messages || [],
    variables: variables.variables || [],
  };
}
