## Cursor Cloud specific instructions

The project is a Next.js 16 accommodation booking website located in `/workspace/accommodation-site`.

### Running the application

- `cd accommodation-site && npm run dev` starts the dev server on port 3000
- `npm run build` creates a production build
- `npm run lint` runs ESLint (flat config format, `eslint.config.mjs`)

### Notes

- Next.js 16 removed the `next lint` CLI subcommand; lint is run via `eslint src` directly.
- External Unsplash images are used for accommodation photos; `next.config.ts` has `images.remotePatterns` configured for `images.unsplash.com`.
- The booking flow uses `sessionStorage` to pass confirmation data between pages (no backend/database).
