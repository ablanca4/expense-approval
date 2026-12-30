import { Router } from 'express';
import type { StatusService } from './status.service.js';

/** HTTP only: read the request, call the service, send the response. */
export function createStatusRouter(service: StatusService): Router {
  const router = Router();

  router.get('/', async (_req, res) => {
    res.json(await service.getStatus());
  });

  return router;
}
