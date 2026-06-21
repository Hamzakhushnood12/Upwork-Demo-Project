import { useCallback, useState } from 'react';

import { mockChatResponses } from '@/data/mockData';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).toLowerCase();
}

function getMockResponse(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('anonymous')) return mockChatResponses.anonymous;
  if (lower.includes('work') || lower.includes('do for')) return mockChatResponses.work;
  if (lower.includes('hello') || lower.includes('hey')) return mockChatResponses.hello;
  return mockChatResponses.default;
}

export function useMockChat(introMessage: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'intro',
      role: 'assistant',
      text: introMessage,
      timestamp: formatTime(new Date()),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: getMockResponse(trimmed),
        timestamp: formatTime(new Date()),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  }, []);

  return { messages, isTyping, sendMessage };
}
