/**
 * 채팅 API 사용 예시
 *
 * 이 파일은 채팅 관련 Hook과 서비스의 사용 방법을 보여줍니다.
 */

'use client';

import { useEffect, useState } from 'react';
import { useChat, useChatSessions } from '@/hooks/use-chat';
import { useChatSSE, useSimpleStreamChat } from '@/hooks/use-chat-sse';
import type { ChatAPI } from '@/lib/types/chat';

// ============ 예시 1: 기본 채팅 세션 관리 ============

export function ChatSessionExample() {
  const {
    session,
    sessions,
    messages,
    variables,
    loading,
    error,
    createSession,
    loadSession,
    loadSessions,
    loadMessages,
    sendMessage,
  } = useChat();

  const userId = 1; // 실제로는 로그인한 사용자 ID
  const characterId = 123; // 캐릭터 ID

  useEffect(() => {
    // 컴포넌트 마운트 시 세션 목록 로드
    loadSessions(userId);
  }, [userId, loadSessions]);

  const handleCreateSession = async () => {
    const sessionId = await createSession({
      mem_no: userId,
      character_idx: characterId,
      model: 'gpt-4',
    });

    if (sessionId) {
      console.log('세션 생성 완료:', sessionId);
      // 세션 로드
      await loadSession(sessionId);
      await loadMessages(sessionId);
    }
  };

  const handleSendMessage = async () => {
    if (!session) return;

    const success = await sendMessage(session.idx, '안녕하세요!');
    if (success) {
      console.log('메시지 전송 완료');
    }
  };

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>에러: {error}</div>;

  return (
    <div>
      <h2>채팅 세션 관리</h2>

      <button onClick={handleCreateSession}>새 세션 만들기</button>

      <h3>세션 목록</h3>
      <ul>
        {sessions.map((s) => (
          <li key={s.idx} onClick={() => loadSession(s.idx)}>
            {s.character_name} - {s.last_message_preview}
          </li>
        ))}
      </ul>

      {session && (
        <div>
          <h3>현재 세션: {session.character_name}</h3>

          <h4>메시지</h4>
          <ul>
            {messages.map((msg, idx) => (
              <li key={idx}>
                <strong>{msg.role}:</strong> {msg.content}
              </li>
            ))}
          </ul>

          <button onClick={handleSendMessage}>메시지 전송</button>

          {variables.length > 0 && (
            <>
              <h4>변수 상태</h4>
              <ul>
                {variables.map((v) => (
                  <li key={v.variable_idx}>
                    {v.name}: {v.current_value}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ============ 예시 2: 세션 목록만 필요한 경우 ============

export function ChatSessionListExample() {
  const userId = 1;
  const { sessions, loading, error, loadSessions, refresh } = useChatSessions(userId);

  useEffect(() => {
    loadSessions(userId, 20); // 최대 20개
  }, [userId, loadSessions]);

  return (
    <div>
      <h2>내 채팅 목록</h2>
      <button onClick={refresh}>새로고침</button>

      {loading && <div>로딩 중...</div>}
      {error && <div>에러: {error}</div>}

      <ul>
        {sessions.map((session) => (
          <li key={session.idx}>
            <img src={session.character_avatar} alt={session.character_name} />
            <div>
              <h3>{session.character_name}</h3>
              <p>{session.last_message_preview}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ============ 예시 3: SSE 스트리밍 채팅 ============

export function StreamingChatExample() {
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [streamingText, setStreamingText] = useState('');
  const [input, setInput] = useState('');

  const { streaming, error, createAndStreamTurn, stopStreaming } = useChatSSE();

  const sessionId = 123; // 실제 세션 ID

  const handleSendMessage = async () => {
    if (!input.trim() || streaming) return;

    // 사용자 메시지 추가
    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setStreamingText('');

    try {
      await createAndStreamTurn(sessionId, input, {
        onDelta: (data) => {
          setStreamingText((prev) => prev + data.text);
        },
        onState: (data) => {
          console.log('변수 상태 업데이트:', data);
        },
        onDone: (data) => {
          // 스트리밍 완료 시 메시지에 추가
          setMessages((prev) => [
            ...prev,
            { role: 'assistant', content: streamingText },
          ]);
          setStreamingText('');
        },
        onError: (err) => {
          console.error('스트리밍 오류:', err);
        },
      });
    } catch (err) {
      console.error('메시지 전송 실패:', err);
    }
  };

  return (
    <div>
      <h2>실시간 스트리밍 채팅</h2>

      {error && <div className="error">{error}</div>}

      <div className="messages">
        {messages.map((msg, idx) => (
          <div key={idx} className={`message ${msg.role}`}>
            <strong>{msg.role}:</strong> {msg.content}
          </div>
        ))}

        {streaming && streamingText && (
          <div className="message assistant streaming">
            <strong>assistant:</strong> {streamingText}
            <span className="cursor">▊</span>
          </div>
        )}
      </div>

      <div className="input-area">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          disabled={streaming}
          placeholder="메시지를 입력하세요..."
        />
        <button onClick={handleSendMessage} disabled={streaming}>
          {streaming ? '전송 중...' : '전송'}
        </button>
        {streaming && (
          <button onClick={stopStreaming}>중단</button>
        )}
      </div>
    </div>
  );
}

// ============ 예시 4: 구조화된 스트리밍 (나레이션 + 대화) ============

export function StructuredStreamingExample() {
  const [narration, setNarration] = useState('');
  const [dialogue, setDialogue] = useState<Array<{ character: string; text: string }>>([]);
  const [currentDialogue, setCurrentDialogue] = useState('');
  const [currentCharacter, setCurrentCharacter] = useState('');

  const { streaming, error, createAndStreamStructured } = useChatSSE();

  const sessionId = 123;

  const handleSendMessage = async (userText: string) => {
    setNarration('');
    setDialogue([]);
    setCurrentDialogue('');

    await createAndStreamStructured(sessionId, userText, {
      onNarration: (text) => {
        setNarration((prev) => prev + text);
      },
      onDialogue: (text, character) => {
        if (character !== currentCharacter) {
          // 새로운 캐릭터의 대화 시작
          if (currentDialogue) {
            setDialogue((prev) => [
              ...prev,
              { character: currentCharacter, text: currentDialogue },
            ]);
          }
          setCurrentCharacter(character);
          setCurrentDialogue(text);
        } else {
          setCurrentDialogue((prev) => prev + text);
        }
      },
      onChoices: (choices) => {
        console.log('선택지:', choices);
      },
      onSuggestedReplies: (replies) => {
        console.log('추천 답변:', replies);
      },
      onDone: () => {
        if (currentDialogue) {
          setDialogue((prev) => [
            ...prev,
            { character: currentCharacter, text: currentDialogue },
          ]);
        }
      },
      onError: (err) => {
        console.error('스트리밍 오류:', err);
      },
    });
  };

  return (
    <div>
      <h2>구조화된 스트리밍</h2>

      {narration && (
        <div className="narration">
          <em>{narration}</em>
        </div>
      )}

      {dialogue.map((d, idx) => (
        <div key={idx} className="dialogue">
          <strong>{d.character}:</strong> {d.text}
        </div>
      ))}

      {streaming && currentDialogue && (
        <div className="dialogue streaming">
          <strong>{currentCharacter}:</strong> {currentDialogue}
        </div>
      )}

      <button onClick={() => handleSendMessage('안녕하세요!')} disabled={streaming}>
        메시지 전송
      </button>
    </div>
  );
}

// ============ 예시 5: 간단한 텍스트 스트리밍 ============

export function SimpleStreamExample() {
  const { text, streaming, error, streamMessage, reset } = useSimpleStreamChat();

  const sessionId = 123;

  return (
    <div>
      <h2>간단한 스트리밍</h2>

      {error && <div className="error">{error}</div>}

      <div className="output">
        {text || '메시지를 전송하면 여기에 표시됩니다.'}
        {streaming && <span className="cursor">▊</span>}
      </div>

      <button
        onClick={() => streamMessage(sessionId, '안녕하세요!')}
        disabled={streaming}
      >
        {streaming ? '스트리밍 중...' : '메시지 전송'}
      </button>

      <button onClick={reset}>초기화</button>
    </div>
  );
}

// ============ 예시 6: 세션 생성 후 즉시 초기화 ============

export function QuickStartChatExample() {
  const { session, messages, variables, loading, createAndLoad } = useChat();

  const handleQuickStart = async () => {
    const sessionId = await createAndLoad({
      mem_no: 1,
      character_idx: 123,
      model: 'gpt-4',
    });

    if (sessionId) {
      console.log('세션 생성 및 초기화 완료:', sessionId);
      // session, messages, variables가 자동으로 로드됨
    }
  };

  return (
    <div>
      <h2>빠른 시작</h2>

      <button onClick={handleQuickStart} disabled={loading}>
        {loading ? '생성 중...' : '새 채팅 시작'}
      </button>

      {session && (
        <div>
          <h3>{session.character_name}와의 대화</h3>
          <p>메시지 개수: {messages.length}</p>
          <p>변수 개수: {variables.length}</p>
        </div>
      )}
    </div>
  );
}

// ============ 예시 7: React Query와 함께 사용 ============

/**
 * React Query 사용 시 (설치 필요: npm install @tanstack/react-query)
 */
/*
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getChatSession, getChatMessages, sendChatMessage } from '@/lib/services/chat-service';

export function ReactQueryChatExample() {
  const queryClient = useQueryClient();
  const sessionId = 123;

  // 세션 조회
  const { data: session, isLoading: sessionLoading } = useQuery({
    queryKey: ['chat', 'session', sessionId],
    queryFn: () => getChatSession(sessionId),
  });

  // 메시지 조회
  const { data: messagesData, isLoading: messagesLoading } = useQuery({
    queryKey: ['chat', 'messages', sessionId],
    queryFn: () => getChatMessages(sessionId),
  });

  // 메시지 전송 mutation
  const sendMessageMutation = useMutation({
    mutationFn: (message: string) => sendChatMessage(sessionId, message),
    onSuccess: () => {
      // 메시지 목록 다시 불러오기
      queryClient.invalidateQueries({ queryKey: ['chat', 'messages', sessionId] });
    },
  });

  const messages = messagesData?.messages || [];

  return (
    <div>
      <h2>React Query 채팅</h2>

      {sessionLoading && <div>세션 로딩 중...</div>}
      {session?.session && <h3>{session.session.character_name}</h3>}

      {messagesLoading && <div>메시지 로딩 중...</div>}
      <ul>
        {messages.map((msg, idx) => (
          <li key={idx}>{msg.content}</li>
        ))}
      </ul>

      <button
        onClick={() => sendMessageMutation.mutate('안녕하세요!')}
        disabled={sendMessageMutation.isPending}
      >
        {sendMessageMutation.isPending ? '전송 중...' : '메시지 전송'}
      </button>
    </div>
  );
}
*/
