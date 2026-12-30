# Build prompt: Fizik Clinic website

You are building the website for Fizik, a physiotherapy business in Beit Hanina with three branches: Clinic, Academy and Community.

## How to work
1. First inspect the repository. Then send a short plan (file structure, data model, routes) and wait for approval.
2. Build **Release 1 only**. Stop when its acceptance criteria pass. Releases 2 and 3 start when I ask.
3. Never invent content: prices, names, credentials, testimonials or statistics. Use visible placeholders such as `[PRICE]`.
4. Ask before adding a paid service or a major dependency not listed here.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS, PostgreSQL, Prisma, react-i18next. Zod for server-side validation. Provide `.env.example`, a seed script and a README with run and deploy steps. No secrets in the repository.

## Goal and users
A mobile-first Arabic and English site with two complete journeys.
- **Patient:** understands that the clinic treats their problem, then books an initial assessment.
- **Physical therapist, student or doctor:** judges a training program, then registers (Release 2).

## Releases
| Release | Scope |
| --- | --- |
| R1 | Home, Clinic, condition pages, booking, About, Contact, admin bookings |
| R2 | Academy, program pages, registration with email confirmation, waitlist, admin programs |
| R3 | Community pages and event sign-up |

Out of scope: patient accounts, medical records, file uploads, chat, forum, online lessons, online payment.

## R1 pages and behaviour
**Home**
- Hero question: «شو أكتر إشي صار صعب عليك بيومك؟» / "What's been hardest for you lately?"
- Under it, problem buttons, each opening a condition page: head and neck pain; spine; joints; jaw (TMJ); dizziness and balance; women's pelvic health; psychological support; other (opens booking).
- Primary button: «احجز تقييمك الأولي» / "Book your assessment".
- Cards for the branches. Academy and Community show a "Coming soon" page until built.

**Clinic:** services, approach ("Education, prevention, active patient involvement"), team, prices and FAQ.

**Condition page:** short description, when to seek urgent care, what the assessment involves, therapist, book button. All medical text is a placeholder marked for clinician review.

**Booking**
- Fields: name, phone, problem (prefilled from the condition page), preferred time, consent. No account.
- No free-text medical history.
- Acceptance: a valid request is saved and appears in admin; invalid fields show a message and keep input; double submit creates one booking; the confirmation says the request was received, not that the appointment is fixed.

**Admin**
- Secure login; the first admin comes from the seed script and environment variables.
- List bookings and set status: new, contacted, confirmed, cancelled.
- New bookings are visibly flagged.

**Every page:** WhatsApp button, one EN/AR toggle in the header styled like a theme toggle, footer with contact details.

## R2 rules (design the data model so these fit, don't build yet)
- Program: title and details AR/EN, trainer, date, price, capacity, accreditation, status.
- Registration: name, email, phone, role.
- Submitting holds a seat for 24 hours and emails a confirmation link; unconfirmed seats are released.
- Two people can't get the last seat; one email can't register twice per program; full programs offer a waitlist.
- Planned programs: Dry Needling 1 and 2; Osteopathy; Women's Health and Pelvic Pain; Craniofacial and Craniomandibular; Balance and Dizziness Rehabilitation.

## Brand
| Token | Value | Use |
| --- | --- | --- |
| almond | `#EDE0D0` | page background |
| ink | `#2B2522` | body text |
| clinic / strong | `#C66231` / `#9E4218` | accent / buttons |
| academy / strong | `#85A2A6` / `#4A6B72` | accent / buttons |
| community / strong | `#88917C` / `#5C664A` | accent / buttons |
| buff, lion | `#E2B280`, `#C49E7A` | decoration only |

- White text goes only on the "strong" shades.
- Fonts (free substitutes for the official ones): Italiana for large English headings only, Cabin for English text, IBM Plex Sans Arabic for Arabic headings, Tajawal for Arabic text.
- Style: warm and human, rounded corners (16px), arched and circular photo frames, curved section dividers, real photos.
- Approved claim: the Academy programs are first in Palestine. Use each program's wording exactly as the client supplies it.
- Logo files: Drive folder `Branding/PNG/Primary Logo` (they will be added to the repository).
- Logo: the triskelion (three spirals) with "FIZIK" and the branch name. Use the supplied file; if missing, use a placeholder and don't draw one.

## Quality bar
- Correct RTL and LTR using logical CSS properties; all interface text in translation files.
- Usable from 360px wide; main content within 2.5 seconds on 4G.
- Labelled fields, keyboard access, visible focus, touch targets of at least 44px.
- HTTPS, server-side validation, rate limiting and spam protection on forms, admin routes protected on the server.

## Contact (placeholders until confirmed)
Instagram `fizik.clinic`; phone `0512568866`; email `Fizikclinic@gmail.com`; Beit Hanina, Hizma ascent, Alley 4.

## Done means
Tests cover booking validation, duplicate submission and admin access control, and they pass. Report what was built, what was tested, what is still a placeholder and any open question.
