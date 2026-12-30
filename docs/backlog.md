# Backlog

Drafts of the tickets that will become GitHub issues. This file goes away once they exist there.

## Milestone 1: Foundation

### 1. Set up the project (Claude)

**Goal:** a working path from the database to the browser, with every automated check in place.

- [x] The page shows whether the database is reachable
- [x] Unit, API, component and browser tests, with at least 80% coverage enforced
- [x] Linting, formatting and strict type checks
- [ ] The same checks pass on GitHub for every pull request

### 2. Show how long the API has been running (Aaron)

**Goal:** make one small change that touches every layer, and learn the branch and pull request routine.

The status card should also show a line such as "Running for: 5 minutes".

- [ ] `GET /api/status` also returns `uptimeSeconds`, a whole number that is never negative
- [ ] The card shows it as "less than a minute", "1 minute" or "5 minutes"
- [ ] The formatting lives in its own function, with unit tests for 0, 59, 60, 119 and 300 seconds
- [ ] Existing tests are updated, and all checks pass
- [ ] The change arrives as a pull request that explains what changed and why

**Where to start:** add the field to `packages/shared/src/system-status.ts`, then run `pnpm codegen` and `pnpm typecheck`. The errors list most of the places that need to change.

**Hints, if you get stuck:**

- Node has a built-in function that returns how long the process has been running.
- A test can't predict an exact uptime. Consider passing the clock into the service, in the same way as the repository.

### 3. Deploy to Render and Neon (both)

**Goal:** a public address that updates whenever a change is merged.

- [ ] Express serves the built React app, so everything shares one address
- [ ] The database runs on Neon, and its password exists only in Render's settings
- [ ] Render checks `/healthz`, which doesn't wake the database
- [ ] The README links to the live app

## Later milestones

Each of these is split into tickets when we reach it.

| Milestone                | Claude builds                      | Aaron builds                                |
| ------------------------ | ---------------------------------- | ------------------------------------------- |
| 2. Login and permissions | Login, sessions, permission checks | Logout, current-user display                |
| 3. Draft reports         | Create and list reports            | Edit and delete reports, line items         |
| 4. Approval workflow     | Submit and approve, with history   | Request changes, withdraw, history timeline |
| 5. Finance               | Support and review                 | Reimbursement queue                         |
| 6. Admin                 | User management                    | Account requests                            |
| 7. Receipts and polish   | File uploads                       | Filters, paging, accessibility fixes        |

## Deliberately left out of the first version

Multiple companies, multiple currencies, several approval levels, automated email, roles that Admins can edit, real payments, a mobile app and reporting charts.
