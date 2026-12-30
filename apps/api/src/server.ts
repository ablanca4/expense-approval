import { pino } from 'pino';
import { createApp } from './app.js';
import { loadEnv } from './config/env.js';
import { createPrismaClient } from './db/prisma.js';

const env = loadEnv();
const logger = pino({ level: env.LOG_LEVEL });
const prisma = createPrismaClient(env.DATABASE_URL);
const app = createApp({ prisma, logger, webDistPath: env.WEB_DIST_PATH });

const server = app.listen(env.PORT, (error) => {
  if (error) {
    logger.fatal({ err: error }, 'Could not start the server');
    process.exit(1);
  }
  logger.info(`API listening on http://localhost:${env.PORT}`);
});

// Hosting platforms send SIGTERM before stopping the app. Finish open requests first.
function shutDown(signal: NodeJS.Signals): void {
  logger.info(`${signal} received, shutting down`);
  server.close(() => {
    void prisma.$disconnect().finally(() => process.exit(0));
  });
}

process.on('SIGTERM', shutDown);
process.on('SIGINT', shutDown);
