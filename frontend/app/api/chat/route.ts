import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import {
  buildSystemPrompt,
  generateLocalAdvisorResponse,
  matchRelevantServices,
} from '@/lib/ai/advisor';
import { getNovaContent } from '@/lib/cms/store';
import { clientIp, rateLimit } from '@/lib/rateLimit';

export const runtime = 'nodejs';

type Provider = 'openai' | 'gemini';

const DEFAULT_MODEL: Record<Provider, string> = {
  openai: 'gpt-4o-mini',
  gemini: 'gemini-3.8-flash',
};

const FOLLOW_UPS = [
  'Tell me about timelines & process',
  'Show deliverables for this service',
  'How do I start a project with Bipul?',
];

/** Calls the OpenAI Chat Completions REST API — no SDK dependency needed. */
async function askOpenAI(
  apiKey: string,
  model: string,
  systemPrompt: string,
  history: Array<{ role: string; content: string }>,
  message: string
): Promise<string> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.6,
      max_tokens: 800,
      messages: [
        { role: 'system', content: systemPrompt },
        ...history
          .filter((m) => m && typeof m.content === 'string' && m.content.trim().length > 0)
          .slice(-10)
          .map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content })),
        { role: 'user', content: message },
      ],
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`OpenAI request failed (${res.status}): ${detail.slice(0, 300)}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const reply = data?.choices?.[0]?.message?.content;
  if (typeof reply !== 'string' || reply.trim().length === 0) {
    throw new Error('OpenAI returned an empty response');
  }
  return reply.trim();
}

/** Calls Gemini through the official SDK, keeping the conversation thread alive. */
async function askGemini(
  apiKey: string,
  model: string,
  systemPrompt: string,
  message: string,
  previousInteractionId: unknown
): Promise<{ reply: string; interactionId?: string }> {
  const client = new GoogleGenAI({ apiKey });
  const interaction = await client.interactions.create({
    model,
    system_instruction: systemPrompt,
    input: message,
    ...(typeof previousInteractionId === 'string' && previousInteractionId.length > 0
      ? { previous_interaction_id: previousInteractionId }
      : {}),
    store: true,
  });

  return {
    reply: interaction.output_text || '',
    interactionId: interaction.id,
  };
}

export async function POST(req: NextRequest) {
  if (!rateLimit(`chat:${clientIp(req.headers)}`, 30, 60 * 1000)) {
    return NextResponse.json(
      { error: 'Too many requests. Please slow down a moment.' },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const message: unknown = body?.message;
    const previousInteractionId: unknown = body?.previousInteractionId;
    const history: Array<{ role: string; content: string }> = Array.isArray(body?.history)
      ? body.history
      : [];

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const trimmed = message.trim();
    const nova = getNovaContent();
    const systemPrompt = buildSystemPrompt();
    const matchedServices = matchRelevantServices(trimmed, 3);

    // Try the engine selected in the admin CMS first, then the other, then the
    // built-in ADK NOVA knowledge engine.
    const order: Provider[] =
      nova.provider === 'gemini' ? ['gemini', 'openai'] : ['openai', 'gemini'];

    for (const provider of order) {
      const model = nova.provider === provider && nova.model ? nova.model : DEFAULT_MODEL[provider];

      if (provider === 'openai') {
        const apiKey = process.env.OPENAI_API_KEY?.trim();
        if (!apiKey) continue;
        try {
          const reply = await askOpenAI(apiKey, model, systemPrompt, history, trimmed);
          return NextResponse.json({
            reply,
            matchedServices,
            followUps: FOLLOW_UPS,
            mode: 'openai',
          });
        } catch (openAiErr) {
          console.warn('OpenAI call failed, trying next engine:', openAiErr);
        }
        continue;
      }

      const apiKey = process.env.GEMINI_API_KEY?.trim();
      if (!apiKey) continue;
      try {
        const { reply, interactionId } = await askGemini(
          apiKey,
          model,
          systemPrompt,
          trimmed,
          previousInteractionId
        );
        return NextResponse.json({
          reply: reply || generateLocalAdvisorResponse(trimmed, history).reply,
          interactionId,
          matchedServices,
          followUps: FOLLOW_UPS,
          mode: 'gemini',
        });
      } catch (geminiErr) {
        console.warn('Gemini call failed, trying next engine:', geminiErr);
      }
    }

    // Seamless built-in ADK NOVA Advisor fallback
    return NextResponse.json(generateLocalAdvisorResponse(trimmed, history));
  } catch (err) {
    console.error('AI chat route error:', err);
    return NextResponse.json(
      { error: 'Unable to process chat request right now.' },
      { status: 500 }
    );
  }
}
