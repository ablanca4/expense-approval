import type { ErrorRequestHandler, RequestHandler } from 'express';

export const apiNotFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: 'No such endpoint' } });
};

/**
 * Express recognises an error handler by its four parameters, so `next` must stay.
 * Details go to the log. The client only gets a generic message, so nothing internal leaks.
 */
export const errorHandler: ErrorRequestHandler = (error: unknown, req, res, next) => {
  req.log.error({ err: error }, 'Unhandled error');
  if (res.headersSent) {
    next(error);
    return;
  }
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong' } });
};
