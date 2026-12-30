<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Deployment target: Cloudflare, free tier (planned)

The site currently runs on Vercel, but the intended host is Cloudflare on the free plan: Workers (vinext, or OpenNext as fallback), D1 for data, R2 for media, and Cloudflare DNS for `qmaxrealty.ge`.

Design for these limits (verified against Cloudflare docs, Dec 2026):

- Workers Free: 100k requests/day, **10 ms CPU per request**, 50 subrequests per request, 128 MB memory.
- D1 Free: 500 MB per database, 50 queries per Worker invocation — batch statements with `db.batch()`.
- R2 Free: 10 GB storage, free egress.
- No native Node modules: `better-sqlite3` and `nodemailer` cannot run on Workers. Data goes through D1 (async API); email goes through an HTTP API or Email Workers.
- Prefer static rendering, ISR, and edge caching over per-request SSR to stay inside the 10 ms CPU budget.

Implications for code in this repo:

- Keep all data access behind `src/lib/db.ts`; do not add `better-sqlite3` calls elsewhere. Expect every export there to become async during the D1 migration.
- Store image bytes in R2 and persist URLs. Never store base64 `data:` URLs in the DB (see `PropertyMediaUploader.tsx`).
- Build the public base URL from an env var, not the hardcoded `https://qmax-realty.vercel.app` strings.
