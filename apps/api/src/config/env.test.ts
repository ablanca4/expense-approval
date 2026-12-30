import { describe, expect, it } from 'vitest';
import { loadEnv } from './env.js';

const DATABASE_URL = 'postgresql://user:password@localhost:5432/example';

describe('loadEnv', () => {
  it('applies defaults when optional variables are missing', () => {
    expect(loadEnv({ DATABASE_URL })).toMatchObject({ PORT: 3000, LOG_LEVEL: 'info' });
  });

  it('converts PORT from a string to a number', () => {
    expect(loadEnv({ DATABASE_URL, PORT: '8080' }).PORT).toBe(8080);
  });

  it('names the variable when a required one is missing', () => {
    expect(() => loadEnv({})).toThrow(/DATABASE_URL/);
  });
});
