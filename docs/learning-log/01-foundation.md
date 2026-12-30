# 1. Foundation

The first piece of work is a page that shows whether the database is reachable. The feature is trivial on purpose: it passes through every layer, so it shows how the whole project fits together.

## Follow one request through the code

1. [StatusCard.tsx](../../apps/web/src/features/status/StatusCard.tsx) needs the status, so it calls a hook.
2. [use-system-status.ts](../../apps/web/src/features/status/use-system-status.ts) asks TanStack Query for it, which handles loading, errors and caching.
3. [api-client.ts](../../apps/web/src/lib/api-client.ts) sends the request, then checks that the reply has the expected shape.
4. [status.routes.ts](../../apps/api/src/features/status/status.routes.ts) receives it on the server. Routes deal only with HTTP.
5. [status.service.ts](../../apps/api/src/features/status/status.service.ts) decides what the answer is. Services hold the rules.
6. [status.repository.ts](../../apps/api/src/features/status/status.repository.ts) queries the database. Only repositories do that.

Both sides use the same definition of the reply, in [system-status.ts](../../packages/shared/src/system-status.ts).

## Compared with legacy JavaScript

**Describing the page instead of updating it.** With jQuery you fetch data, find an element and change its text, and you also have to remember to hide the spinner. In React, the component describes what the page looks like for each state (loading, failed, loaded), and React updates the page when the state changes.

**Types disappear when the code runs.** TypeScript checks your code as you write it, then its types are removed. It can't know what a server really sent. That's why data from outside, such as API replies and environment variables, is also checked at runtime with Zod. The type is derived from the Zod schema, so there's only one definition to maintain.

**Passing dependencies in.** Legacy code often reaches for a global. Here, [app.ts](../../apps/api/src/app.ts) hands each piece what it needs: the service receives a repository, and the repository receives a database client. This is called dependency injection. It lets [status.service.test.ts](../../apps/api/src/features/status/status.service.test.ts) test "the database is down" with a fake repository, without breaking a real database.

## Three kinds of tests

| Kind        | Example                                                                             | What is real                         |
| ----------- | ----------------------------------------------------------------------------------- | ------------------------------------ |
| Unit        | [status.service.test.ts](../../apps/api/src/features/status/status.service.test.ts) | One function, with fakes around it   |
| Integration | [app.test.ts](../../apps/api/src/app.test.ts)                                       | The API and a real Postgres database |
| End to end  | [smoke.spec.ts](../../e2e/tests/smoke.spec.ts)                                      | Everything, in a real browser        |

The React tests in [App.test.tsx](../../apps/web/src/App.test.tsx) sit between the first two: real components, with a fake API.

## A mistake the type checker caught

The React tests are set to fail if a component makes a request that the test didn't plan for. That setting was renamed in the latest version of MSW, the fake API library. The tests still passed under the old name, but the setting was being ignored. Only the type check reported it, which is why the automated checks run it as well as the tests.

## Questions an interviewer might ask

- Why validate an API reply when TypeScript already gives it a type?
- What does splitting routes, services and repositories make easier?
- When would you use a fake in a test, and when a real database?
