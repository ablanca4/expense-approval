# Expense Approval

An internal tool for claiming back work expenses. Employees submit reports, their manager approves them or asks for changes, and Finance pays them out.

I'm building it to learn how production React, TypeScript and Node applications are put together. It is a work in progress: the foundation is done, and login comes next.

## Stack

| Part    | Tools                                                         |
| ------- | ------------------------------------------------------------- |
| Web app | React, Vite, TanStack Query, Tailwind CSS                     |
| API     | Node.js, Express, Prisma, PostgreSQL                          |
| Shared  | Zod schemas, used by the API and the web app                  |
| Testing | Vitest, React Testing Library, Supertest, Playwright          |
| Checks  | Strict TypeScript, ESLint and Prettier, run by GitHub Actions |

## Running it locally

You need [Node.js 26](https://nodejs.org), [pnpm](https://pnpm.io/installation) and [Docker](https://www.docker.com/products/docker-desktop/).

```sh
pnpm install
cp apps/api/.env.example apps/api/.env
pnpm db:up
pnpm dev
```

Then open http://localhost:5173.

## Useful commands

| Command          | What it does                                                |
| ---------------- | ----------------------------------------------------------- |
| `pnpm dev`       | Runs the web app and API, reloading when files change       |
| `pnpm test`      | Runs the unit, API and component tests (needs the database) |
| `pnpm build`     | Builds everything for production                            |
| `pnpm test:e2e`  | Runs the browser tests against that build                   |
| `pnpm lint`      | Looks for likely mistakes                                   |
| `pnpm typecheck` | Checks types in every package                               |
| `pnpm format`    | Formats all files                                           |

Before the first `pnpm test:e2e`, download its browser with `pnpm --filter @expenses/e2e exec playwright install chromium`.

## Finding your way around

- `apps/web`: the React app
- `apps/api`: the Express API
- `packages/shared`: schemas and types that both sides use
- `e2e`: browser tests
- [GLOSSARY.md](GLOSSARY.md): what the business terms mean
- [docs/adr](docs/adr): why the major decisions were made
- [docs/learning-log](docs/learning-log): what I learned from each piece of work
- [Issues](https://github.com/ablanca4/expense-approval/issues) and [milestones](https://github.com/ablanca4/expense-approval/milestones): what is done, what comes next and what was left out on purpose
