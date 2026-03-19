import OpenAI from 'openai';
import { ProfileInput, QuizQuestion } from '@/types/index';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MAX_ATTEMPTS = 3;

function buildPrompt(profile: ProfileInput): string {
  return `You are a tech career advisor. Based on this person's profile, generate as many multiple-choice questions as you need to confidently recommend the best tech skill or course for them.

Profile:
- Name: ${profile.name}
- Age: ${profile.age}
- Sex: ${profile.sex}
- Current Career: ${profile.currentCareer}

Guidelines:
- Decide the number of questions freely — ask exactly what you need, no more, no less
- Questions must be short, plain language, no jargon
- Each question must have exactly 4 answer options
- Ask only what genuinely helps you recommend a tech path — e.g. comfort with computers, learning style, time availability, interest areas (AI, web, data, security, mobile), problem-solving preference
- Do NOT ask generic or filler questions

Respond with a JSON object with a single key "questions" whose value is an array of objects.
Each object must have:
- "question": string (max 12 words)
- "options": array of exactly 4 strings

No other keys.`;
}

function parseAndValidate(content: string): QuizQuestion[] | null {
  let parsed: unknown;
  try { parsed = JSON.parse(content); } catch { return null; }

  if (typeof parsed !== 'object' || parsed === null || !('questions' in parsed)) return null;

  const { questions } = parsed as { questions: unknown };

  if (!Array.isArray(questions) || questions.length === 0) return null;

  const valid = questions.every(
    (q) =>
      typeof q === 'object' && q !== null &&
      typeof (q as Record<string, unknown>).question === 'string' &&
      Array.isArray((q as Record<string, unknown>).options) &&
      ((q as Record<string, unknown>).options as unknown[]).length === 4 &&
      ((q as Record<string, unknown>).options as unknown[]).every((o) => typeof o === 'string')
  );

  if (!valid) return null;
  return questions as QuizQuestion[];
}

export async function generateQuestions(profile: ProfileInput): Promise<QuizQuestion[]> {
  const prompt = buildPrompt(profile);

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.choices[0]?.message?.content ?? '';
    const questions = parseAndValidate(content);
    if (questions !== null) return questions;
  }

  throw new Error(`Failed to generate questions after ${MAX_ATTEMPTS} attempts.`);
}
