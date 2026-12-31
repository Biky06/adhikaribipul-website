'use client';

import React from 'react';
import { Sparkles, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAIChat } from '@/components/ai/AIChatContext';

// Opens ADK NOVA with a question already framed around this project.
export const CaseStudyActions: React.FC<{ title: string }> = ({ title }) => {
  const { openChat } = useAIChat();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        variant="gold"
        size="md"
        icon={<Sparkles className="w-4 h-4" />}
        iconPosition="left"
        onClick={() =>
          openChat(
            `Give me a detailed breakdown of the "${title}" project — the architecture, key engineering decisions, and how I could build something similar for my business.`
          )
        }
      >
        Ask ADK NOVA About This Build
      </Button>
      <Button href="/contact" variant="outline" size="md" icon={<Send className="w-4 h-4" />}>
        Start a Similar Project
      </Button>
    </div>
  );
};
