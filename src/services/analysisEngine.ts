import OpenAI from 'openai';
import { ProfileInput, QAPair, Recommendation } from '@/types/index';
import { fetchContext } from '@/services/ragService';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const MAX_ATTEMPTS = 3;

function buildPrompt(
  profile: ProfileInput,
  qaPairs: QAPair[],
  contextDocs?: string[]
): string {
  const qaPairsText = qaPairs
    .map((pair, i) => `Q${i + 1}: ${pair.question}\nA${i + 1}: ${pair.answer}`)
    .join('\n\n');

  const contextSection =
    contextDocs && contextDocs.length > 0
      ? `\n\nAdditional context documents:\n${contextDocs.map((doc, i) => `[${i + 1}] ${doc}`).join('\n')}`
      : '';

  return `You are a tech career guidance expert. Analyze the following user profile and their answers to 10 assessment questions, then recommend exactly 3 specific tech courses or technical skills they should learn.

User Profile:
Name: ${profile.name}
Age: ${profile.age}
Sex: ${profile.sex}
Current Career: ${profile.currentCareer}${contextSection}

Question & Answer Pairs:
${qaPairsText}

IMPORTANT: Recommendations MUST be specific tech courses or technical skills only (e.g. "Machine Learning with Python", "Full-Stack Web Development", "Cloud Architecture on AWS", "Data Analysis with SQL & Python"). Do NOT suggest non-tech careers, soft skills, or general advice.

Respond with a JSON object containing a single key "recommendations" whose value is an array of exactly 3 objects. Each object must have:
- "career": a non-empty string naming the specific tech course or skill
- "likelihood": an integer between 0 and 100 representing how well-suited the user is for this path

Do not include any other keys.`;
}

function parseAndValidate(content: string): Recommendation[] | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    return null;
  }

  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('recommendations' in parsed)
  ) {
    return null;
  }

  const { recommendations } = parsed as { recommendations: unknown };

  if (!Array.isArray(recommendations) || recommendations.length !== 3) {
    return null;
  }

  const valid = recommendations.every(
    (r) =>
      typeof r === 'object' &&
      r !== null &&
      typeof (r as Record<string, unknown>).career === 'string' &&
      ((r as Record<string, unknown>).career as string).trim().length > 0 &&
      typeof (r as Record<string, unknown>).likelihood === 'number' &&
      Number.isInteger((r as Record<string, unknown>).likelihood) &&
      (r as Record<string, unknown>).likelihood >= 0 &&
      (r as Record<string, unknown>).likelihood <= 100
  );

  if (!valid) return null;

  return recommendations as Recommendation[];
}

export async function analyzeResponses(
  profile: ProfileInput,
  qaPairs: QAPair[],
  ragEnabled?: boolean
): Promise<Recommendation[]> {
  let contextDocs: string[] | undefined;

  if (ragEnabled) {
    contextDocs = await fetchContext(profile);
  }

  const prompt = buildPrompt(profile, qaPairs, contextDocs);

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }],
    });

    const content = response.choices[0]?.message?.content ?? '';
    const recommendations = parseAndValidate(content);

    if (recommendations !== null) {
      return recommendations;
    }
  }

  throw new Error(
    `Failed to get exactly 3 valid recommendations after ${MAX_ATTEMPTS} attempts. Please try again.`
  );
}
