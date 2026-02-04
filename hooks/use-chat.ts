/**
 * useChat Hook
 * 채팅 세션 및 메시지 관리를 위한 React Hook
 */

'use client';

import { useState, useCallback } from 'react';
import type { ChatAPI } from '@/lib/types/chat';
import {
  createChatSession,
  getChatSession,
  getChatSessions,
  getChatMessages,
  getChatVariables,
  sendChatMessage,
  createAndInitializeSession,
  loadFullSession,
} from '@/lib/services/chat-service';

export interface UseChatOptions {
  autoLoad?: boolean;
  onError?: (error: string) => void;
}

export interface UseChatReturn {
  // State
  session: ChatAPI.Session | null;
  sessions: ChatAPI.Session[];
  messages: ChatAPI.Message[];
  variables: ChatAPI.Variable[];
  loading: boolean;
  error: string | null;

  // Actions
  createSession: (request: ChatAPI.CreateSessionRequest) => Promise<number | null>;
  loadSession: (sessionId: string | number) => Promise<void>;
  loadSessions: (memNo: number, limit?: number) => Promise<void>;
  loadMessages: (sessionId: string | number) => Promise<void>;
  loadVariables: (sessionId: string | number) => Promise<void>;
  sendMessage: (sessionId: string | number, message: string) => Promise<boolean>;
  createAndLoad: (request: ChatAPI.CreateSessionRequest) => Promise<number | null>;
  loadFullSessionData: (sessionId: string | number) => Promise<void>;
  clearError: () => void;
}

/**
 * 채팅 관리 Hook
 */
export function useChat(options?: UseChatOptions): UseChatReturn {
  const [session, setSession] = useState<ChatAPI.Session | null>(null);
  const [sessions, setSessions] = useState<ChatAPI.Session[]>([]);
  const [messages, setMessages] = useState<ChatAPI.Message[]>([]);
  const [variables, setVariables] = useState<ChatAPI.Variable[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleError = useCallback(
    (errorMessage: string) => {
      setError(errorMessage);
      options?.onError?.(errorMessage);
    },
    [options]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * 세션 생성
   */
  const createSession = useCallback(
    async (request: ChatAPI.CreateSessionRequest): Promise<number | null> => {
      setLoading(true);
      clearError();

      try {
        const result = await createChatSession(request);

        if (!result.ok || !result.session_idx) {
          handleError(result.message || '세션 생성에 실패했습니다.');
          return null;
        }

        return result.session_idx;
      } catch (err) {
        handleError('세션 생성 중 오류가 발생했습니다.');
        return null;
      } finally {
        setLoading(false);
      }
    },
    [clearError, handleError]
  );

  /**
   * 세션 조회
   */
  const loadSession = useCallback(
    async (sessionId: string | number) => {
      setLoading(true);
      clearError();

      try {
        const result = await getChatSession(sessionId);

        if (!result.ok || !result.session) {
          handleError(result.message || '세션을 불러오는데 실패했습니다.');
          return;
        }

        setSession(result.session);
      } catch (err) {
        handleError('세션 조회 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    },
    [clearError, handleError]
  );

  /**
   * 세션 목록 조회
   */
  const loadSessions = useCallback(
    async (memNo: number, limit?: number) => {
      setLoading(true);
      clearError();

      try {
        const result = await getChatSessions(memNo, limit);

        if (!result.ok) {
          handleError(result.message || '세션 목록을 불러오는데 실패했습니다.');
          return;
        }

        setSessions(result.sessions || []);
      } catch (err) {
        handleError('세션 목록 조회 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    },
    [clearError, handleError]
  );

  /**
   * 메시지 목록 조회
   */
  const loadMessages = useCallback(
    async (sessionId: string | number) => {
      setLoading(true);
      clearError();

      try {
        const result = await getChatMessages(sessionId);

        if (!result.ok) {
          handleError(result.message || '메시지를 불러오는데 실패했습니다.');
          return;
        }

        setMessages(result.messages || []);
      } catch (err) {
        handleError('메시지 조회 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    },
    [clearError, handleError]
  );

  /**
   * 변수 상태 조회
   */
  const loadVariables = useCallback(
    async (sessionId: string | number) => {
      setLoading(true);
      clearError();

      try {
        const result = await getChatVariables(sessionId);

        if (!result.ok) {
          handleError(result.message || '변수 상태를 불러오는데 실패했습니다.');
          return;
        }

        setVariables(result.variables || []);
      } catch (err) {
        handleError('변수 조회 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    },
    [clearError, handleError]
  );

  /**
   * 메시지 전송
   */
  const sendMessage = useCallback(
    async (sessionId: string | number, message: string): Promise<boolean> => {
      setLoading(true);
      clearError();

      try {
        const result = await sendChatMessage(sessionId, message);

        if (!result.ok) {
          handleError(result.message || '메시지 전송에 실패했습니다.');
          return false;
        }

        // 메시지 전송 후 메시지 목록 갱신
        await loadMessages(sessionId);

        return true;
      } catch (err) {
        handleError('메시지 전송 중 오류가 발생했습니다.');
        return false;
      } finally {
        setLoading(false);
      }
    },
    [clearError, handleError, loadMessages]
  );

  /**
   * 세션 생성 후 즉시 초기화
   */
  const createAndLoad = useCallback(
    async (request: ChatAPI.CreateSessionRequest): Promise<number | null> => {
      setLoading(true);
      clearError();

      try {
        const result = await createAndInitializeSession(request);

        if (!result.success) {
          handleError(result.error || '세션 생성에 실패했습니다.');
          return null;
        }

        // 상태 업데이트
        if (result.session) setSession(result.session);
        if (result.messages) setMessages(result.messages);
        if (result.variables) setVariables(result.variables);

        return result.sessionId ?? null;
      } catch (err) {
        handleError('세션 생성 중 오류가 발생했습니다.');
        return null;
      } finally {
        setLoading(false);
      }
    },
    [clearError, handleError]
  );

  /**
   * 세션 전체 데이터 로드
   */
  const loadFullSessionData = useCallback(
    async (sessionId: string | number) => {
      setLoading(true);
      clearError();

      try {
        const result = await loadFullSession(sessionId);

        if (!result.success) {
          handleError(result.error || '세션 데이터를 불러오는데 실패했습니다.');
          return;
        }

        // 상태 업데이트
        if (result.session) setSession(result.session);
        setMessages(result.messages);
        setVariables(result.variables);
      } catch (err) {
        handleError('세션 데이터 조회 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    },
    [clearError, handleError]
  );

  return {
    // State
    session,
    sessions,
    messages,
    variables,
    loading,
    error,

    // Actions
    createSession,
    loadSession,
    loadSessions,
    loadMessages,
    loadVariables,
    sendMessage,
    createAndLoad,
    loadFullSessionData,
    clearError,
  };
}

/**
 * 간단한 세션 관리 Hook (세션 목록만 필요한 경우)
 */
export function useChatSessions(memNo?: number) {
  const [sessions, setSessions] = useState<ChatAPI.Session[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadSessions = useCallback(
    async (userMemNo: number, limit?: number) => {
      setLoading(true);
      setError(null);

      try {
        const result = await getChatSessions(userMemNo, limit);

        if (!result.ok) {
          setError(result.message || '세션 목록을 불러오는데 실패했습니다.');
          return;
        }

        setSessions(result.sessions || []);
      } catch (err) {
        setError('세션 목록 조회 중 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const refresh = useCallback(() => {
    if (memNo) {
      loadSessions(memNo);
    }
  }, [memNo, loadSessions]);

  return {
    sessions,
    loading,
    error,
    loadSessions,
    refresh,
  };
}
