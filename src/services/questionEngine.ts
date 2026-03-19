import OpenAI from 'openai';
import { ProfileInput } from '@/types/index';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const MAX_ATTEMPTS = 3;

function buildPrompt(profile: ProfileInput): string {
  return `You are a career guidance expert. Generate exactly 10 personalized career assessment questions for the following person:

Name: ${profile.name}
Age: ${profile.age}
Sex: ${profile.sex}
Current Career: ${profile.currentCareer}

The questions should be tailored to their background and help assess their strengths, interests, and potential for transitioning into tech/AI-related careers.

Respond with a JSON object containing a single key "questions" whose value is an array of exactly 10 strings, each string being one question. Do not include any other keys.`;
}

function parseAndValidate(content: string): string[] | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    return null;
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('questions' in parsed)
  ) {
    return null;
  }

  const { questions } = parsed as { questions: unknown };

  if (
    !Array.isArray(questions) ||
    questions.length !== 10 ||
    !questions.every((q) => typeof q === 'string' && q.trim().length > 0)
  ) {
    return null;
  }

  return questions as string[];
}

export async function generateQuestions(profile: ProfileInput): Promise<string[]> {
  const prompt = buildPrompt(profile);

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.choices[0]?.message?.content ?? '';
    const questions = parseAndValidate(content);

    if (questions !== null) {
      return questions;
    }
  }

  throw new Error(
    `Failed to generate exactly 10 valid questions after ${MAX_ATTEMPTS} attempts. Please try again.`
  );
}
