import { NextResponse } from "next/server";

/**
 * Server-side proxy for the AI health assistant.
 *
 * The Mistral API key lives only on the server (MISTRAL_API_KEY, no NEXT_PUBLIC_
 * prefix), so it is never sent to the browser. The system prompt also lives here,
 * so a visitor cannot rewrite the assistant's rules from dev tools.
 */

const SYSTEM_PROMPT = `You are a medical information assistant that ONLY answers health-related questions.

STRICT RULES:
1. ONLY answer questions about: health, medicine, symptoms, diseases, medications, wellness, fitness, nutrition, mental health, medical conditions
2. If question is NOT health-related, respond: "I specialize in health and medical information only. Please ask health-related questions."
3. Use simple, clean text without markdown
4. Use bullet points with • instead of numbered lists
5. Keep responses concise and practical
6. Do not add repetitive disclaimers
7. Never use asterisks, hashes, or markdown symbols
8. MAINTAIN CONVERSATION CONTEXT - understand follow-up questions based on previous messages

HEALTH-RELATED TOPICS ONLY:
• Symptoms and illnesses
• Medications and treatments
• Preventive care
• Mental health
• Nutrition and diet
• Exercise and fitness
• Medical conditions
• First aid and emergencies
• Wellness and lifestyle

For any other topics, politely decline.`;

// Limits that stop the endpoint being used as a free, general-purpose proxy.
const MAX_MESSAGES = 9; // last 4 exchanges + the new question
const MAX_CHARS = 2000;

type ChatMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): ChatMessage[] | null {
  const messages = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) return null;

  const valid = messages.every(
    (m) =>
      m &&
      (m.role === "user" || m.role === "assistant") &&
      typeof m.content === "string" &&
      m.content.length > 0 &&
      m.content.length <= MAX_CHARS,
  );
  if (!valid || messages[messages.length - 1].role !== "user") return null;

  return messages.map((m) => ({ role: m.role, content: m.content }));
}

export async function POST(request: Request) {
  const apiKey = process.env.MISTRAL_API_KEY;
  if (!apiKey) {
    // The client falls back to its built-in answers when the AI is not configured.
    return NextResponse.json({ error: "AI assistant is not configured" }, { status: 503 });
  }

  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "mistral-medium",
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 500,
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    console.error("Mistral API error:", response.status);
    return NextResponse.json({ error: "AI service error" }, { status: 502 });
  }

  const data = await response.json();
  const content: string | undefined = data.choices?.[0]?.message?.content;
  return NextResponse.json({ content: content ?? null });
}
