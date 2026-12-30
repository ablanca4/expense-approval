# Server-side sessions instead of JWTs

People log in with an email and password, and the API keeps their session on the server, identified by a cookie that browser JavaScript can't read. JWTs are common in tutorials, but the only client is our own web app, and server-side sessions can be revoked immediately when an account is disabled or its roles change. The cost is a session lookup on each request, which is negligible at this scale.

## Considered Options

- **JWTs**: useful when several services must verify a user independently, which we don't have. They are hard to revoke before they expire.
- **A hosted service (Auth0, Clerk)**: less work and often right for a business, but it hides the parts this project exists to teach.
