import { setupServer } from 'msw/node';

/** A fake API that intercepts requests, so components run their real fetching code in tests. */
export const server = setupServer();
