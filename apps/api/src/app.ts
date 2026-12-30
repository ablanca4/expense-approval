import path from 'node:path';
import express, { type Express } from 'express';
import helmet from 'helmet';
import type { Logger } from 'pino';
import { pinoHttp } from 'pino-http';
import type { PrismaClient } from './db/prisma.js';
import { createStatusRepository } from './features/status/status.repository.js';
import { createStatusRouter } from './features/status/status.routes.js';
import { createStatusService } from './features/status/status.service.js';
import { apiNotFoundHandler, errorHandler } from './middleware/error-handler.js';

interface AppDependencies {
  prisma: PrismaClient;
  logger: Logger;
  webDistPath?: string | undefined;
}

/**
 * Builds the app without starting it, so tests can use it without opening a port.
 * Dependencies are passed in rather than imported, so tests can swap them.
 */
export function createApp({ prisma, logger, webDistPath }: AppDependencies): Express {
  const app = express();

  app.use(helmet());

  // For the hosting platform. It deliberately skips the database: it is called every few
  // seconds, which would stop a serverless database from ever going to sleep.
  app.get('/healthz', (_req, res) => {
    res.json({ ok: true });
  });

  app.use(pinoHttp({ logger }));
  app.use(express.json());

  const statusService = createStatusService(createStatusRepository(prisma), logger);
  app.use('/api/status', createStatusRouter(statusService));

  app.use('/api', apiNotFoundHandler);

  if (webDistPath) {
    const root = path.resolve(webDistPath);
    app.use(express.static(root));
    // Any other URL is a page inside the React app, which does its own routing.
    app.get('/{*path}', (_req, res) => {
      res.sendFile('index.html', { root });
    });
  }

  app.use(errorHandler);

  return app;
}
