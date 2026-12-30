import type { SystemStatus } from '@expenses/shared';
import type { Logger } from 'pino';
import type { StatusRepository } from './status.repository.js';

/** Business rules. Services know nothing about HTTP, which keeps them easy to test. */
export function createStatusService(repository: StatusRepository, logger: Logger) {
  return {
    async getStatus(): Promise<SystemStatus> {
      try {
        await repository.ping();
        return { database: 'up' };
      } catch (error) {
        logger.error({ err: error }, 'Database ping failed');
        return { database: 'down' };
      }
    },
  };
}

export type StatusService = ReturnType<typeof createStatusService>;
