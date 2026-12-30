import { z } from 'zod';

/** What `GET /api/status` returns. The API builds it and the web app validates it. */
export const systemStatusSchema = z.object({
  database: z.enum(['up', 'down']),
});

// Derived from the schema, so the type and the runtime check can never disagree.
export type SystemStatus = z.infer<typeof systemStatusSchema>;
