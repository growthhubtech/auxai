import { ProfileInput } from '@/types/index';

/**
 * Stub implementation — RAG enrichment is not yet implemented.
 * Returns an empty context array always.
 */
export async function fetchContext(_profile: ProfileInput): Promise<string[]> {
  return [];
}
