import type { PrismaClient } from '../../db/prisma.js';

/** Data access. Only repositories talk to the database. */
export function createStatusRepository(prisma: PrismaClient) {
  return {
    async ping(): Promise<void> {
      await prisma.$queryRaw`SELECT 1`;
    },
  };
}

export type StatusRepository = ReturnType<typeof createStatusRepository>;
