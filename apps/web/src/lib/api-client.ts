import type { z } from 'zod';

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`The API responded with status ${status}`);
    this.name = 'ApiError';
    this.status = status;
  }
}

/**
 * Fetches JSON and checks it against a schema. TypeScript can't see what a server really
 * sends, so without the check the return type would only be a promise nobody verified.
 */
export async function apiGet<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
): Promise<z.infer<Schema>> {
  const response = await fetch(path);
  // Unlike most HTTP libraries, fetch doesn't reject on 4xx or 5xx.
  if (!response.ok) throw new ApiError(response.status);
  return schema.parse(await response.json());
}
