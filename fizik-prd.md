# Fizik Website — Product Requirements Document (PRD)

| | |
| --- | --- |
| **Status** | Draft for approval — no website code starts until this plan is approved (per `fizik-agent-build-prompt.md`) |
| **Sources** | `fizik-agent-build-prompt.md`, `fizik-brand-style.md`, assets in `Branding/` |
| **Rule throughout** | Never invent prices, names, credentials, testimonials or statistics. Unconfirmed content stays as a visible placeholder (`[PRICE]`, `[TEAM MEMBER]`, …) until the client supplies it. |

---

## 1. Vision: one triskelion, three doors

Fizik is one brand with three branches — **Clinic**, **Academy**, **Community** — under a single layout and a single logo: the triskelion of three spirals over "FIZIK" and the branch name.

The website's creative idea follows the logo:

- **People arrive by problem, not by department.** The homepage opens with a human question — «شو أكتر إشي صار صعب عليك بيومك؟» / "What's been hardest for you lately?" — and problem buttons, not a menu of services.
- **The three spirals are the wayfinding system.** Each branch has its own colour (see §4); the branch colour tints the page section, buttons, photo frames and dividers, so a visitor always knows which door they walked through.
- **Movement is reserved for two moments only** — the spiral and the journey timeline (§12). Everything else stays calm, warm and fast.

Branch taglines (from the brand guide):

| Branch | Tagline | Tone |
| --- | --- | --- |
| Clinic | Because You Are Body Mind & Soul - Inseparable | Whole-person care |
| Academy | First to Learn… First to Lead | Leadership in training |
| Community | One Community, One Health | Participation and volunteering |

## 2. Users and journeys

| Visitor | Journey |
| --- | --- |
| **Patient** | Understands the clinic treats their problem → books an initial assessment (Release 1) |
| **Therapist / student / doctor** | Judges a training program → registers (Release 2) |
| **Community member** | Discovers an event → signs up (Release 3) |
| **Clinic admin** | Logs in → works the booking list (Release 1) |

## 3. Experience concept

### 3.1 Home — start from the problem

1. Hero question (above), then the problem buttons, each opening its condition page:
   head and neck pain · spine · joints · jaw (TMJ) · dizziness and balance ·
   women's pelvic health · psychological support · other (opens booking).
2. Primary button: «احجز تقييمك الأولي» / "Book your assessment".
3. Branch cards for Clinic / Academy / Community. Academy and Community show a
   "Coming soon" page until their releases ship.

### 3.2 Signature touches — adopted design direction: Concept 1, "The Turn"

Chosen after the design-lead review of three concepts (The Turn / Three Rooms /
The Body Remembers). One memorable element per page; booking clarity beats
visual effects; reduced-motion users get static layouts and plain links.

- **Home — The Turn.** The supplied triskelion seal sits inside a ring of three
  branch-coloured arcs with the three branches as arms (Clinic, Academy,
  Community) and a fixed "Book now" hub that never moves. Choosing an arm turns
  the seal 120° toward that branch, fills that arm, and floods the hero with the
  branch colour before the browser follows the link. Nothing animates on its own.
- **Clinic — The approach line.** A single thread uncoils from the triskelion
  seal (in a dashed coil) and threads the three approved stops: Education →
  Prevention → Active patient involvement.
- **Condition pages — The care path.** A winding threaded path starts at the
  seal, passes the three visit stops (clinician-review placeholders) and ends at
  the booking button as the path's endpoint. Urgent-care guidance sits beside
  the condition header on desktop.
- **Booking — The centre seal.** One stud of the seal inks in per completed
  form group (details → concern & time → consent); the full seal appears on
  "request received". The seal is never arc-shaped, so it can't read as a
  loading spinner; all validation and errors remain plain text.
- **About — The triskelion triptych.** Three seals turned 120° apart, labelled
  Body · Mind · Soul in the branch colours. Hover or keyboard focus turns all
  three together (one turns, all turn). Page clips rotated bounds at 360px.
- **Contact — The arched address doorway.** An arched doorway with the seal pin
  holds the clinic address; channel cards and call/WhatsApp buttons stay plain.
- **Coming soon (Academy / Community) — The branch seal.** The supplied seal
  ringed and haloed in the branch colour, static, with a single "coming soon"
  state.
- **Scroll reveals** are limited to the journey timeline and care path
  (Magic UI BlurFade) and render statically when reduced motion is preferred.

Placeholders remain where content is unconfirmed: `[PRICE]`, `[TEAM MEMBER]`,
`[THERAPIST NAME]`, clinician-review medical copy, real consented photos.

### 3.3 Shape language

Rounded corners (16px), arched and circular photo frames ringed in the branch
colour, curved section dividers, a very light wavy-line pattern background,
and photos that gradient-fade into the branch colour. Real photos of the team
and courses only — no stock imagery — with the consent of everyone pictured.

## 4. Brand system

Tokens (official colours; "strong" shades proposed in the brand guide for
accessible button contrast — white text only on strong shades):

| Token | Value | Use |
| --- | --- | --- |
| almond (page background) | `#EDE0D0` | Global background |
| ink (body text) | `#2B2522` | Text |
| clinic / strong | `#C66231` / `#9E4218` | Clinic accent / buttons |
| academy / strong | `#85A2A6` / `#4A6B72` | Academy accent / buttons |
| community / strong | `#88917C` / `#5C664A` | Community accent / buttons |
| buff, lion | `#E2B280`, `#C49E7A` | Decoration only |

CSS variables per branch are specified in `fizik-brand-style.md` §7
(`[data-section="academy"]`, `[data-section="community"]`).

| Use | Official font | Free web substitute |
| --- | --- | --- |
| Large English headings | Golden | Italiana (English headings only) |
| English text | Gill Sans | Cabin |
| Arabic headings | DIN Next LT Arabic | IBM Plex Sans Arabic |
| Arabic text | GE SS Three Light | Tajawal |

⚠️ The commercial fonts' files exist in `Branding/Fonts/`, but a webfont
licence must be confirmed before publishing them; until then the free
substitutes above are the default.

**Logo and assets.** Use the supplied files — `Branding/PNG/Primary Logo/`
(8 variants), `Primary icon/`, `Secondary icon/`, `Wordmark/`, `Patterns/`
(Wide/Zoomed), `ACADEMY/`. If a needed file is missing, render a labelled
placeholder — never redraw the logo.

## 5. Information architecture (Release 1 routes)

```
/                     Home (problem-first entry)
/clinic               Services, approach, team, prices, FAQ
/clinic/[condition]   One page per problem button (8 conditions)
/book                  Initial-assessment booking form
/about                 About
/contact               Contact details
/academy, /community  "Coming soon" until R2 / R3
/admin                 Secure login → bookings list
```

## 6. Release 1 — functional requirements

### 6.1 Clinic page
Services, approach ("Education, prevention, active patient involvement"),
team (`[TEAM MEMBER]` placeholders), prices (`[PRICE]` placeholders), FAQ.

### 6.2 Condition page (×8)
Short description, when to seek urgent care, what the assessment involves,
therapist (`[THERAPIST]`), book button. **All medical text is a placeholder
marked for clinician review before launch.**

### 6.3 Booking
- Fields: name, phone, problem (prefilled from the condition page),
  preferred time, consent. No account, **no free-text medical history**.
- Acceptance: a valid request is saved and appears in admin · invalid fields
  show a message and keep the user's input · double-submit creates exactly
  one booking · confirmation wording says the request was *received*, not
  that an appointment is fixed.

### 6.4 Admin
Secure login (first admin from seed script + environment variables);
bookings list with status `new → contacted → confirmed / cancelled`;
new bookings visibly flagged. Admin routes are protected on the server.

### 6.5 Every page
WhatsApp button · one EN/AR toggle in the header styled like a theme toggle ·
footer with contact details.

## 7. Releases 2 and 3 (designed for now, built later)

- **R2 Academy:** program pages (title/details AR+EN, trainer, date, price,
  capacity, accreditation, status) and registration (name, email, phone,
  role). Submitting holds a seat 24h pending an emailed confirmation link;
  unconfirmed seats release. Two people cannot take the last seat; one email
  cannot register twice per program; full programs offer a waitlist.
  Planned programs: Dry Needling 1 and 2; Osteopathy; Women's Health and
  Pelvic Pain; Craniofacial and Craniomandibular; Balance and Dizziness
  Rehabilitation. Approved claim — Academy programs are the first in
  Palestine — used with each program's exact client-supplied wording.
- **R3 Community:** community pages and event sign-up.

**Out of scope (all releases):** patient accounts, medical records, file
uploads, chat, forum, online lessons, online payment.

## 8. Content rules and placeholder register

| Item | Status |
| --- | --- |
| Prices, team names/credentials/photos | `[PLACEHOLDER]` — client to supply |
| Condition-page medical copy | Placeholder, clinician review gate before launch |
| Timeline step names/copy (§3.2) | Placeholder, clinician review |
| Testimonials / statistics | None — never invented |
| Contact details (§11) | Supplied, but "confirm before publishing" per brand guide |
| Font webfont licence | Open question (§4) |
| Photo consent (patients, participants) | Required before any photo ships |

## 9. Quality bar

- Correct RTL and LTR via logical CSS properties; all UI text in translation
  files (react-i18next). Usable from 360px wide; main content within
  2.5 seconds on 4G.
- Accessibility: labelled fields, keyboard access, visible focus, touch
  targets ≥ 44px; animation respects reduced-motion preferences.
- Security: HTTPS, server-side Zod validation, rate limiting and spam
  protection on forms, no secrets in the repository (`.env.example` only).

## 10. Stack

Next.js (App Router) · TypeScript · Tailwind CSS · PostgreSQL · Prisma ·
react-i18next · Zod. Deliverables with R1: `.env.example`, seed script,
README (run/deploy steps).

Data model sketch: `Booking` (R1) · `AdminUser` (R1) · `Program`,
`Registration`, `WaitlistEntry` (R2 — modelled now, built in R2).

## 11. Contact placeholders (confirm before launch)

Instagram `fizik.clinic` · phone `0512568866` · email `Fizikclinic@gmail.com`
· Beit Hanina, Hizma ascent, Alley 4.

## 12. Agent tooling — MCP servers (this project only)

Configured in `opencode.json` at the project root — **not** in the global
OpenCode config, so these servers exist only for the Fizik project.
Verify anytime with `opencode mcp list` (all four showed `connected`).

| Tool | Server | What it adds | Use here |
| --- | --- | --- | --- |
| shadcn MCP | `npx shadcn@latest mcp` | Browse/search/install ready-made components from registries | Component source for R1 UI. Free, fits the stack. When the app is scaffolded, register `@magicui` (`https://magicui.design/r/{name}.json`) in `components.json` so both registries are browsable. |
| Magic UI MCP | `npx @magicuidesign/mcp@latest` | Animated components | **Journey-timeline and care-path reveals only** (BlurFade, §3.2) — no other animated components without approval. Requires Node 22+. |
| Playwright MCP | `npx @playwright/mcp@latest` | Browser automation via accessibility snapshots | QA journeys: booking happy-path/invalid/double-submit, EN⇄AR toggle + RTL layout at 360px, admin login gating. Requires Node 20+. |
| Chrome DevTools MCP | `npx chrome-devtools-mcp@latest` | Live Chrome inspection: console, network, performance traces | Debugging under the hood — console errors, slow requests, perf traces against the 2.5s/4G budget. Requires Node LTS + Google Chrome; the browser launches only when a tool needs it. |

Division of labour: Playwright proves the *user journey* works;
DevTools explains *why* something is slow or broken underneath.
Privacy note: DevTools exposes browser content to the agent — run it only
against local/staging builds with synthetic test data, never real patient
bookings.

## 13. Acceptance criteria (Release 1)

1. Booking validation, duplicate-submission and admin access-control tests
   exist and pass.
2. Every §6.3 booking acceptance bullet holds end-to-end (Playwright).
3. EN/AR toggle flips direction and layout correctly at 360px (Playwright);
   no console errors and perf trace within budget (DevTools).
4. No invented content anywhere: every unconfirmed item renders as a
   labelled placeholder from the §8 register.
5. Build report states what was built, what was tested, what is still a
   placeholder, and open questions — then stops. R2/R3 start only on request.
