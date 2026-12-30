import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { systemStatusSchema } from '@expenses/shared';
import { pino } from 'pino';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from './app.js';
import { loadEnv } from './config/env.js';
import { createPrismaClient, type PrismaClient } from './db/prisma.js';

const logger = pino({ level: 'silent' });

// Integration tests: real Express app, real Postgres.
describe('app', () => {
  let prisma: PrismaClient;

  beforeAll(() => {
    prisma = createPrismaClient(loadEnv().DATABASE_URL);
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('GET /api/status reports a reachable database', async () => {
    const response = await request(createApp({ prisma, logger })).get('/api/status');

    expect(response.status).toBe(200);
    expect(systemStatusSchema.parse(response.body)).toEqual({ database: 'up' });
  });

  it('GET /healthz answers', async () => {
    const response = await request(createApp({ prisma, logger })).get('/healthz');

    expect(response.status).toBe(200);
  });

  it('answers unknown API paths with a JSON 404', async () => {
    const response = await request(createApp({ prisma, logger })).get('/api/nope');

    expect(response.status).toBe(404);
    expect(response.body).toMatchObject({ error: { code: 'NOT_FOUND' } });
  });

  it('hides internal details when something unexpected fails', async () => {
    // A web folder that doesn't exist makes sending index.html fail.
    const app = createApp({ prisma, logger, webDistPath: 'does-not-exist' });

    const response = await request(app).get('/reports');

    expect(response.status).toBe(500);
    expect(response.text).not.toContain('does-not-exist');
  });

  describe('with a built web app', () => {
    let webDistPath: string;

    beforeAll(async () => {
      webDistPath = await mkdtemp(path.join(tmpdir(), 'expenses-web-'));
      await writeFile(path.join(webDistPath, 'index.html'), '<title>Expenses</title>');
    });

    afterAll(async () => {
      await rm(webDistPath, { recursive: true });
    });

    it('serves the React app for page URLs', async () => {
      const response = await request(createApp({ prisma, logger, webDistPath })).get('/reports/42');

      expect(response.status).toBe(200);
      expect(response.text).toContain('<title>Expenses</title>');
    });

    it('still answers unknown API paths with a JSON 404', async () => {
      const response = await request(createApp({ prisma, logger, webDistPath })).get('/api/nope');

      expect(response.status).toBe(404);
    });
  });
});
