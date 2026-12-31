import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import {
  buildSystemPrompt,
  generateLocalAdvisorResponse,
  matchRelevantServices,
} from '@/lib/ai/advisor';
import { clientIp, rateLimit } from '@/lib/rateLimit';

export const runtime = 'nodejs';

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
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey) {
      try {
        const client = new GoogleGenAI({ apiKey });
        const interaction = await client.interactions.create({
          model: 'gemini-3.8-flash',
          system_instruction: buildSystemPrompt(),
          input: trimmed,
          ...(typeof previousInteractionId === 'string' && previousInteractionId.length > 0
            ? { previous_interaction_id: previousInteractionId }
            : {}),
          store: true,
        });

        const matchedServices = matchRelevantServices(trimmed, 3);

        return NextResponse.json({
          reply: interaction.output_text || generateLocalAdvisorResponse(trimmed, history).reply,
          interactionId: interaction.id,
          matchedServices,
          followUps: [
            'Tell me about timelines & process',
            'Show deliverables for this service',
            'How do I start a project with Bipul?',
          ],
          mode: 'gemini',
        });
      } catch (geminiErr) {
        console.warn('Gemini API call failed, falling back to built-in ADK NOVA Advisor:', geminiErr);
      }
    }

    // Seamless built-in ADK NOVA Advisor fallback
    const localResponse = generateLocalAdvisorResponse(trimmed, history);
    return NextResponse.json(localResponse);
  } catch (err) {
    console.error('AI chat route error:', err);
    return NextResponse.json(
      { error: 'Unable to process chat request right now.' },
      { status: 500 }
    );
  }
}
