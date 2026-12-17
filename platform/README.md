# Ocasio · fresh platform

Independent Next.js + NestJS + PostgreSQL implementation. The application at the repository root is historical reference only and is unchanged.

## Phase 1 public website preview

From `platform/`, use Node 22, npm, and Python 3 for the local static server.

```sh
npm ci
npm run build -w @ocasio/marketing
npm run preview -w @ocasio/marketing
```

Open [the local preview](http://127.0.0.1:4173). The preview serves
`apps/marketing/out/` on loopback and returns the exported 404 page for missing
URLs. The public site has no required application environment variables or
services.

### Cloudflare Pages preview and production settings

Use a Free Pages project. Keep `main` as the production branch with automatic
production deployments disabled during review. Build
`codex/phase-1-seo` as a Preview deployment and confirm its commit in
the deployment details. Enable or trigger a production deployment only after
the founder approves publication.

| Setting | Value |
| --- | --- |
| Repository / production branch | `tanmaytyagii/Ocasio` / `main` |
| Preview branch | `codex/phase-1-seo` |
| Framework preset | Next.js (Static HTML Export), with the overrides below |
| Root directory | `platform` |
| Build command | `npm ci && npm run build -w @ocasio/marketing` |
| Build output directory | `apps/marketing/out` |
| Build environment | `NODE_VERSION=22.23.4`, `SKIP_DEPENDENCY_INSTALL=1` |

The generated output contains the static routes, `404.html`, Pages `_headers`,
`robots.txt`, `sitemap.xml`, and a branded share image. The preview stays
`noindex` and uses the Cloudflare preview URL for social metadata. Confirm
the preview HTTPS URL, direct routes, branded HTTP 404 and headers on Pages.

After approval, set `OCASIO_SITE_URL` to the final HTTPS origin in the
**Production** build environment, then deploy from `main`. This enables
indexing, self-canonical URLs, the production sitemap, and structured data.
The variable takes an origin only, for example `https://ocasio.example`.
Feature-branch builds stay `noindex` even if the production value is inherited.

After a local build, check the static export from `platform/` with
`python3 apps/marketing/scripts/verify-export.py`. To check an indexable build,
pass `--origin` with the expected production origin. To check preview sharing
metadata, pass `--share-origin` with the expected preview origin.

## Local development

Use Node 22 and Docker. From this directory:

```sh
npm ci
npm run setup:local
npm run db:up
docker compose up -d mailpit
npm run db:migrate
npm run db:seed
npm run dev
```

Local setup preserves existing settings and generates a missing session signing secret without printing it. Database is local-only at port 55432. Website: [localhost:3000](http://127.0.0.1:3000). API: [localhost:4100](http://127.0.0.1:4100/api/v1/health/ready). Development API docs: [OpenAPI](http://127.0.0.1:4100/api/docs). Use the configured canonical web origin (default `http://127.0.0.1:3000`) for CSRF-protected requests.

Markets are research-only records, not bookable supply. No fake vendors, reviews, bookings or successful payments are seeded. The initial public design is provisional, not an approved final brand kit.

## Checks and operations

```sh
npm run doctor
npm run typecheck
npm test
npm run test:integration
npm run build
npm run preview
```

Integration tests create and remove only their own newly named test database. The configured application database is never reset. `preview` serves the compiled local build; it is not a hosted production deployment.

`npm run db:probe -- unique-key` atomically writes a local-only diagnostic event plus audit record. The worker produces a deduplicated receipt; it does not invoke financial providers. The worker separately delivers authentication mail to local Mailpit. `npm run db:backup` writes a private ignored SQL backup. See [runbook](docs/LOCAL-RUNBOOK.md), [architecture](docs/ARCHITECTURE.md), [implementation status](docs/IMPLEMENTATION-STATUS.md) and [verification evidence](docs/VERIFICATION.md).

PostgreSQL-backed anonymous sessions and CSRF verification now exist; see [security scope](docs/SECURITY.md). Email/password identity is implemented, with optional Google configuration; authenticated business resource permissions remain gated work, along with vendor admission, booking/payment/assistance functionality and legal approvals. No live transaction endpoint is exposed by this foundation.

Continue from [session handoff](../SESSION-HANDOFF.md). Account setup and local email: [authentication setup](docs/AUTH-SETUP.md).
