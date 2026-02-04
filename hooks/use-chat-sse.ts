/**
 * useChatSSE Hook
 * Server-Sent Events (SSE)를 사용한 실시간 채팅 스트리밍 Hook
 *
 * 설치 필요: npm install @microsoft/fetch-event-source
 */

'use client';

import { useState, useCallback, useRef } from 'react';
import type { ChatAPI } from '@/lib/types/chat';
import { createChatTurn } from '@/lib/services/chat-service';

// @microsoft/fetch-event-source 동적 import
let fetchEventSource: any = null;

// 브라우저 환경에서만 로드
if (typeof window !== 'undefined') {
  import('@microsoft/fetch-event-source').then((module) => {
    fetchEventSource = module.fetchEventSource;
  }).catch(() => {
    console.warn('fetch-event-source not found. Please install: npm install @microsoft/fetch-event-source');
  });
}

export interface UseChatSSEOptions {
  apiBase?: string;
  onError?: (error: string) => void;
}

export interface UseChatSSEReturn {
  // State
  streaming: boolean;
  error: string | null;

  // Actions
  streamTurn: (
    turnId: number,
    handlers: ChatAPI.StreamHandlers
  ) => void;
  streamTurnStructured: (
    turnId: number,
    handlers: ChatAPI.StructuredStreamHandlers
  ) => Promise<void>;
  createAndStreamTurn: (
    sessionId: number,
    userText: string,
    handlers: ChatAPI.StreamHandlers
  ) => Promise<void>;
  createAndStreamStructured: (
    sessionId: number,
    userText: string,
    handlers: ChatAPI.StructuredStreamHandlers
  ) => Promise<void>;
  stopStreaming: () => void;
  clearError: () => void;
}

/**
 * SSE 스트리밍 채팅 Hook
 */
export function useChatSSE(options?: UseChatSSEOptions): UseChatSSEReturn {
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const apiBase = options?.apiBase || process.env.NEXT_PUBLIC_API_URL || '';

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

  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setStreaming(false);
  }, []);

  /**
   * 기본 턴 스트리밍 (delta, state, done 이벤트)
   */
  const streamTurn = useCallback(
    (turnId: number, handlers: ChatAPI.StreamHandlers) => {
      if (!fetchEventSource) {
        handleError('fetch-event-source가 로드되지 않았습니다.');
        return;
      }

      setStreaming(true);
      clearError();

      const controller = new AbortController();
      abortControllerRef.current = controller;

      const url = `${apiBase}/v1/chat/turns/${turnId}/stream`;

      fetchEventSource(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
        signal: controller.signal,

        async onopen(res: Response) {
          const contentType = res.headers.get('content-type') || '';
          if (!contentType.includes('text/event-stream')) {
            const text = await res.text().catch(() => '');
            throw new Error(
              `SSE failed: status=${res.status}, content-type=${contentType}, body=${text.slice(0, 200)}`
            );
          }
        },

        onmessage(ev: any) {
          try {
            const data = JSON.parse(ev.data);

            if (ev.event === 'delta') {
              handlers.onDelta(data);
            } else if (ev.event === 'state') {
              handlers.onState?.(data);
            } else if (ev.event === 'done') {
              handlers.onDone?.(data);
              setStreaming(false);
            }
          } catch (err) {
            handlers.onError?.(err);
            handleError('이벤트 파싱 중 오류가 발생했습니다.');
          }
        },

        onerror(err: any) {
          if (err.name === 'AbortError') {
            return; // 정상 종료
          }
          handlers.onError?.(err);
          handleError('스트리밍 중 오류가 발생했습니다.');
          setStreaming(false);
          throw err;
        },

        openWhenHidden: true,
      });
    },
    [apiBase, clearError, handleError]
  );

  /**
   * 구조화된 턴 스트리밍 (narration, dialogue, choices, suggested_replies)
   */
  const streamTurnStructured = useCallback(
    async (
      turnId: number,
      handlers: ChatAPI.StructuredStreamHandlers
    ): Promise<void> => {
      if (!fetchEventSource) {
        handleError('fetch-event-source가 로드되지 않았습니다.');
        return Promise.reject(new Error('fetch-event-source not loaded'));
      }

      return new Promise((resolve, reject) => {
        setStreaming(true);
        clearError();

        const controller = new AbortController();
        abortControllerRef.current = controller;

        const url = `${apiBase}/v1/chat/turns/${turnId}/stream-structured`;

        fetchEventSource(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,

          async onopen(res: Response) {
            const contentType = res.headers.get('content-type') || '';
            if (!contentType.includes('text/event-stream')) {
              throw new Error(`SSE failed: status=${res.status}`);
            }
          },

          onmessage(ev: any) {
            try {
              const data = JSON.parse(ev.data);

              if (ev.event === 'delta') {
                if (data.type === 'narration') {
                  handlers.onNarration(data.text);
                } else if (data.type === 'dialogue') {
                  handlers.onDialogue(data.text, data.character);
                }
              } else if (ev.event === 'choices') {
                handlers.onChoices?.(data.choices);
              } else if (ev.event === 'suggested_replies') {
                handlers.onSuggestedReplies?.(data.replies);
              } else if (ev.event === 'state') {
                handlers.onState?.(data);
              } else if (ev.event === 'done') {
                handlers.onDone?.(data);
                setStreaming(false);
                controller.abort();
                resolve();
              }
            } catch (err) {
              handlers.onError?.(err);
              handleError('이벤트 파싱 중 오류가 발생했습니다.');
              controller.abort();
              reject(err);
            }
          },

          onerror(err: any) {
            if (err.name === 'AbortError') {
              return; // 정상 종료
            }
            handlers.onError?.(err);
            handleError('스트리밍 중 오류가 발생했습니다.');
            setStreaming(false);
            controller.abort();
            reject(err);
          },

          openWhenHidden: true,
        });
      });
    },
    [apiBase, clearError, handleError]
  );

  /**
   * 턴 생성 후 즉시 스트리밍 시작 (기본)
   */
  const createAndStreamTurn = useCallback(
    async (
      sessionId: number,
      userText: string,
      handlers: ChatAPI.StreamHandlers
    ) => {
      try {
        setStreaming(true);
        clearError();

        // 1. 턴 생성
        const turnResult = await createChatTurn(sessionId, userText);

        if (!turnResult.ok || !turnResult.turnId) {
          throw new Error('턴 생성에 실패했습니다.');
        }

        // 2. 스트리밍 시작
        streamTurn(turnResult.turnId, handlers);
      } catch (err) {
        handleError('턴 생성 중 오류가 발생했습니다.');
        setStreaming(false);
        throw err;
      }
    },
    [clearError, handleError, streamTurn]
  );

  /**
   * 턴 생성 후 즉시 스트리밍 시작 (구조화)
   */
  const createAndStreamStructured = useCallback(
    async (
      sessionId: number,
      userText: string,
      handlers: ChatAPI.StructuredStreamHandlers
    ) => {
      try {
        setStreaming(true);
        clearError();

        // 1. 턴 생성
        const turnResult = await createChatTurn(sessionId, userText);

        if (!turnResult.ok || !turnResult.turnId) {
          throw new Error('턴 생성에 실패했습니다.');
        }

        // 2. 구조화된 스트리밍 시작
        await streamTurnStructured(turnResult.turnId, handlers);
      } catch (err) {
        handleError('턴 생성 중 오류가 발생했습니다.');
        setStreaming(false);
        throw err;
      }
    },
    [clearError, handleError, streamTurnStructured]
  );

  return {
    streaming,
    error,
    streamTurn,
    streamTurnStructured,
    createAndStreamTurn,
    createAndStreamStructured,
    stopStreaming,
    clearError,
  };
}

/**
 * 간단한 텍스트 스트리밍 Hook
 * 텍스트만 스트리밍하는 간단한 경우 사용
 */
export function useSimpleStreamChat(options?: UseChatSSEOptions) {
  const [text, setText] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { createAndStreamTurn, stopStreaming: stop } = useChatSSE(options);

  const streamMessage = useCallback(
    async (sessionId: number, userText: string) => {
      setText('');
      setError(null);
      setStreaming(true);

      try {
        await createAndStreamTurn(sessionId, userText, {
          onDelta: (data) => {
            setText((prev) => prev + data.text);
          },
          onDone: () => {
            setStreaming(false);
          },
          onError: (err) => {
            setError(String(err));
            setStreaming(false);
          },
        });
      } catch (err) {
        setError(String(err));
        setStreaming(false);
      }
    },
    [createAndStreamTurn]
  );

  const reset = useCallback(() => {
    setText('');
    setError(null);
  }, []);

  return {
    text,
    streaming,
    error,
    streamMessage,
    stopStreaming: stop,
    reset,
  };
}
