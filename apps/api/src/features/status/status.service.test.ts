import { pino } from 'pino';
import { describe, expect, it } from 'vitest';
import { createStatusService } from './status.service.js';

const logger = pino({ level: 'silent' });

// A unit test: the repository is a hand-written fake, so no database is involved.
describe('status service', () => {
  it('reports the database as up when the ping succeeds', async () => {
    const service = createStatusService({ ping: () => Promise.resolve() }, logger);

    expect(await service.getStatus()).toEqual({ database: 'up' });
  });

  it('reports the database as down when the ping fails', async () => {
    const service = createStatusService(
      { ping: () => Promise.reject(new Error('connection refused')) },
      logger,
    );

    expect(await service.getStatus()).toEqual({ database: 'down' });
  });
});
