# Fizik Clinic Website — Release 1

Bilingual (Arabic RTL / English LTR) physiotherapy site for Fizik Clinic,
Beit Hanina: problem-first homepage, clinic + condition pages, initial
assessment booking, and a protected admin bookings desk. Academy and
Community are "Coming soon" until Releases 2–3.

See `fizik-prd.md` for the full product requirements and
`fizik-agent-build-prompt.md` / `fizik-brand-style.md` for the brief and brand system.

## Run locally

```bash
npm install
cp .env.example .env        # adjust ADMIN_EMAIL / ADMIN_PASSWORD / AUTH_SECRET
npm run db:push             # create the local database
npm run db:seed             # create the first admin from .env
npm run dev                 # http://localhost:3000
```

Local dev admin (from the shipped `.env`): `admin@fizik.local` / `fizik-dev-admin` — change before any real deployment.

Tests: `npm test` (booking validation, double-submit dedupe, honeypot, admin auth, rate limiting).

## Database

Local development uses **SQLite** (`file:./dev.db`) so the site runs without a
database server. Production targets **PostgreSQL**: in `prisma/schema.prisma`
change `provider = "sqlite"` to `"postgresql"`, set
`DATABASE_URL="postgresql://…"`, then run `npx prisma db push` (or migrate)
and `npm run db:seed`. All models (`Booking`, `AdminUser`, plus the designed
R2 `Program` / `Registration` / `WaitlistEntry`) are provider-agnostic.

## Deploy

Standard Next.js deployment: set the env vars above to production values
(strong `AUTH_SECRET`, real admin password), install, build (`npm run build`),
start (`npm start`). No secrets belong in the repository — `.env` is gitignored.

## OpenCode MCP tools (this project only)

Configured in `opencode.json` (project-local, not global). Verify with
`opencode mcp list`:

| Server | Purpose here |
| --- | --- |
| shadcn | Browse/install components from registries (`components.json` registers `@shadcn` + `@magicui`) |
| magicui | Animated components — used only for the journey-timeline and care-path reveals (BlurFade); renders statically with reduced motion |
| playwright | Visual + journey QA: screenshots, mobile/desktop, AR/EN, booking flow, admin gating |
| chrome-devtools | Console, network and performance traces against the 2.5s-on-4G budget |

## Placeholders — never invented content

Prices (`[PRICE]`), team names/credentials/photos, all condition-page medical
copy (clinician-review gate), opening hours, and photo frames (real consented
photos to be supplied; brand patterns shown meanwhile) are labelled
placeholders. Contact details are as supplied by the clinic and flagged
"confirm before launch" in the PRD.
