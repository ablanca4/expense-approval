# Separate React app and Express API

The frontend is a React single-page app built with Vite, and the backend is a standalone Express API, even though Next.js could serve both. This project exists to learn React and Node to an industry standard, and a hard client/server boundary makes each side's responsibilities explicit. We give up server rendering, which matters little for an internal tool behind a login.

## Considered Options

- **Next.js**: common in job listings, but it blends the two sides and hides much of the Node work.
- **NestJS for the API**: strong conventions, but it would supply the layering that we want to learn by building it ourselves.
