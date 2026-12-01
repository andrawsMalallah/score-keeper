Score Keeper is a Next.js static export backed by Supabase. `main` is for Render Static Sites; `node-server` preserves the former Render Node web service version.

## Render Static Site

- Branch: `main`
- Build command: `npm ci && npm run build`
- Publish directory: `out`
- Build environment: set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the Supabase project. These public values are embedded in the browser build; Supabase Row Level Security protects user data.
- Node version: 24

The export includes `/`, `/cards/`, `/domino/`, `/cards/play/`, and `/domino/play/` as real HTML routes. The root route chooses a game after browser sign-in. No Render rewrite is needed for these routes. Create a new Render Static Site from `main` and switch traffic to it only after checking sign-in, direct route refresh, and score writes. The existing Node web service will continue to use its current deployed commit until you change or retire it.

## Getting Started

Copy `.env.example` to `.env.local`, set the two Supabase values, and run the development server with Node 24:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser. Run `npm run build` to create the `out` directory locally.

You can edit the launch page in `src/app/page.tsx`. The page updates during local development.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Checks

Run `npx tsc --noEmit`, `npm run lint`, `npm test`, and `npm run build` before deployment.
