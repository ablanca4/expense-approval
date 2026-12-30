import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    env: {
      DATABASE_URL:
        process.env.TEST_DATABASE_URL ??
        'postgresql://expenses:expenses@localhost:5433/expenses_test',
    },
    coverage: {
      include: ['src/**/*.ts'],
      // server.ts only starts the process. The browser tests cover it.
      exclude: ['src/generated/**', 'src/server.ts'],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
