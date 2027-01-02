'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { AdvisorServiceSummary } from '@/lib/ai/advisor';
import type { AiMode } from '@/lib/cms/types';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  matchedServices?: AdvisorServiceSummary[];
  followUps?: string[];
  mode?: AiMode;
}

export interface ChatWelcome {
  message: string;
  followUps: string[];
}

interface AIChatContextValue {
  isOpen: boolean;
  messages: ChatMessage[];
  loading: boolean;
  activeMode: AiMode;
  openChat: (initialQuestion?: string) => void;
  closeChat: () => void;
  sendMessage: (text: string) => Promise<void>;
  resetChat: () => void;
}

const FALLBACK_WELCOME: ChatWelcome = {
  message:
    "Hi! I'm **ADK NOVA**, the personal AI concierge for **Bipul Adhikari** & **WebCraft Studios Pvt. Ltd.**\n\nAsk me about any of our 8 services and I'll share deliverables, tech stacks, and timelines.",
  followUps: [
    'What services do you offer?',
    'I need a website or SaaS MVP',
    'Tell me about UI/UX & Branding',
    'How does WebCraft Studios work?',
  ],
};

function buildWelcomeMessage(welcome: ChatWelcome): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    content: welcome.message,
    followUps: welcome.followUps,
  };
}

const AIChatContext = createContext<AIChatContextValue | null>(null);

// Static hosting has no /api/chat. The local advisor (lib/ai/advisor.ts) is not
// browser-safe (it reads CMS content via fs), so we point users to /contact instead.
const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

export const AIChatProvider: React.FC<{ children: React.ReactNode; welcome?: ChatWelcome }> = ({
  children,
  welcome,
}) => {
  const seed = welcome ?? FALLBACK_WELCOME;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [buildWelcomeMessage(seed)]);
  const [loading, setLoading] = useState(false);
  const [interactionId, setInteractionId] = useState<string | null>(null);
  const [activeMode, setActiveMode] = useState<AiMode>('concierge');

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      const userMsg: ChatMessage = {
        id: `u_${Date.now()}`,
        role: 'user',
        content: trimmed,
      };

      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);

      try {
        if (IS_STATIC_EXPORT) {
          setMessages((prev) => [
            ...prev,
            {
              id: `a_${Date.now()}`,
              role: 'assistant',
              content:
                "I'm running in a lightweight static version of the site, so I can't answer live questions right now. For a tailored response from Bipul, please share your project brief on **/contact** — he reviews every inquiry personally.",
              matchedServices: [],
              followUps: ['How do I reach Bipul?', 'What services are available?'],
              mode: 'concierge',
            },
          ]);
          return;
        }

        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          cache: 'no-store',
          body: JSON.stringify({
            message: trimmed,
            previousInteractionId: interactionId,
            history: messages.map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          setMessages((prev) => [
            ...prev,
            {
              id: `err_${Date.now()}`,
              role: 'assistant',
              content:
                data.error ||
                'ADK NOVA is briefly unavailable. You can still reach Bipul directly on /contact.',
            },
          ]);
          return;
        }

        if (data.interactionId) setInteractionId(data.interactionId);
        if (data.mode) setActiveMode(data.mode);

        const assistantMsg: ChatMessage = {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content:
            data.reply ||
            'I am ready to help! Ask about any service or visit /contact to reach Bipul directly.',
          matchedServices: data.matchedServices || [],
          followUps: data.followUps || [],
          mode: data.mode,
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now()}`,
            role: 'assistant',
            content:
              'Connection issue occurred. You can still browse all capabilities on /services or submit a project brief on /contact.',
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [loading, interactionId, messages]
  );

  const openChat = useCallback(
    (initialQuestion?: string) => {
      setIsOpen(true);
      if (initialQuestion && initialQuestion.trim().length > 0) {
        setTimeout(() => {
          sendMessage(initialQuestion);
        }, 120);
      }
    },
    [sendMessage]
  );

  const closeChat = useCallback(() => setIsOpen(false), []);

  const resetChat = useCallback(() => {
    setMessages([buildWelcomeMessage(seed)]);
    setInteractionId(null);
  }, [seed]);

  return (
    <AIChatContext.Provider
      value={{
        isOpen,
        messages,
        loading,
        activeMode,
        openChat,
        closeChat,
        sendMessage,
        resetChat,
      }}
    >
      {children}
    </AIChatContext.Provider>
  );
};

export function useAIChat(): AIChatContextValue {
  const ctx = useContext(AIChatContext);
  if (!ctx) {
    throw new Error('useAIChat must be used inside AIChatProvider');
  }
  return ctx;
}
