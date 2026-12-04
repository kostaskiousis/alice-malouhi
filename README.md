# Alice Malouhi — Online Arabic Lessons

Premium responsive website and online lesson-request platform for **Alice Malouhi**, focused exclusively on online Arabic lessons.

The project combines a modern editorial website with a functional booking flow, Supabase database integration and booking confirmation experience.

---

## Current Service

The public teaching service offered by the website is:

- **Online Arabic Lessons**

Arabic is the only lesson language available through the website and booking system.

Alice's professional biography remains independent from the lesson service.

Her professional background may still reference:

- Arabic
- Greek
- French
- English
- French Language & Literature
- Previous French and Arabic teaching experience
- Translation and interpretation experience

These references are part of Alice's professional history and do **not** mean that French lessons are currently offered through the website.

---

## Main Features

### Website

The website includes:

- Premium editorial design
- Responsive desktop layout
- Responsive tablet layout
- Responsive mobile layout
- Custom Alice Malouhi branding
- Custom AM monogram
- Midnight Navy / Ivory / Gold visual identity
- Cormorant Garamond typography
- Manrope interface typography
- Fullscreen navigation menu
- Page transition animations
- Scroll reveal animations
- Arabic lesson presentation
- Pricing section
- Professional biography
- Contact section
- Online lesson request system

---

## Arabic Lessons

The website currently offers:

```text
ONLINE ARABIC LESSONS
```

There is no lesson-language selector between Arabic and French.

The booking system treats every request as:

```text
language = Arabic
```

---

## Pricing

The current lesson plans are:

| Plan | Duration | Price |
|---|---:|---:|
| Intro Session | 30 minutes | €10 |
| Single Lesson | 60 minutes | €20 |
| Progress Package | 4 × 60 minutes | €76 |
| Commit Package | 8 × 60 minutes | €144 |

---

## Intro Session Credit

The website currently communicates the following rule:

If a student starts with the:

```text
Intro Session — €10
```

and later chooses either:

```text
Progress Package
```

or:

```text
Commit Package
```

the €10 Intro Session cost is deducted from the selected package.

---

## Booking System

Students can submit an Arabic lesson request by selecting:

- Lesson package
- Current level
- Learning goal
- Preferred date
- Preferred time
- Name
- Email
- Phone
- Preferred contact method
- Optional message
- Privacy acceptance

The booking language is not selected by the visitor.

It is fixed by the application as:

```text
Arabic
```

---

## Booking Flow

The current booking flow is:

```text
Student
   ↓
booking.html
   ↓
script.js
   ↓
Supabase REST API
   ↓
public.bookings
   ↓
confirmation.html
```

---

## Booking Status

Every new booking request is created with:

```text
status = pending
```

A submitted request is **not automatically a confirmed lesson**.

The selected date and time represent the student's preference.

Alice must confirm the final appointment.

---

## Booking Reference

Every successful booking receives a unique reference.

Example:

```text
AM-20261013-ABC123
```

The format is:

```text
AM-YYYYMMDD-XXXXXX
```

The reference is stored inside Supabase and is also passed to the confirmation page.

---

## Confirmation Page

After a successful booking request, the student is redirected to:

```text
confirmation.html
```

The confirmation page can display:

- Booking reference
- Language
- Selected package
- Price
- Duration
- Preferred date
- Preferred time
- Pending confirmation status

The displayed language is always:

```text
Arabic
```

---

## Technology

### Frontend

The project uses:

```text
HTML5
CSS3
Vanilla JavaScript
```

No frontend framework is required.

The project does **not** require:

```text
React
Vue
Angular
Vite
npm
Node.js build process
```

for the frontend website.

---

## Database

The project uses:

```text
Supabase
```

with:

```text
PostgreSQL
```

The booking table is:

```text
public.bookings
```

---

## Booking Database Fields

The booking system currently works with fields such as:

```text
id
booking_reference
created_at
student_name
student_email
student_phone
contact_preference
language
package_code
package_name
price_eur
lesson_count
lesson_duration_minutes
level
goal
preferred_date
preferred_time
message
privacy_accepted
privacy_accepted_at
status
```

---

## Language Field

The database keeps the `language` column for compatibility and future flexibility.

All new website bookings use:

```text
Arabic
```

The database schema also restricts the accepted value to:

```text
language = 'Arabic'
```

---

## Package Codes

The supported package codes are:

```text
intro
single
progress
commit
```

They correspond to:

```text
intro
→ Intro Session
→ €10
→ 1 × 30 minutes
```

```text
single
→ Single Lesson
→ €20
→ 1 × 60 minutes
```

```text
progress
→ Progress Package
→ €76
→ 4 × 60 minutes
```

```text
commit
→ Commit Package
→ €144
→ 8 × 60 minutes
```

---

## Supported Levels

The booking form currently supports:

```text
Complete beginner
Beginner
Elementary
Intermediate
Advanced
Not sure
```

---

## Supported Learning Goals

The booking form currently supports:

```text
Conversation
Work
Studies
Travel
Personal interest
Other
```

---

## Contact Preferences

Students can choose:

```text
Email
Phone
Either
```

---

## Booking Security

The booking system uses several security and validation layers.

### Frontend Validation

The website includes:

- Required fields
- Email validation
- Maximum text lengths
- Privacy acceptance
- Honeypot bot field
- Controlled package values
- Arabic-only booking logic

---

## Supabase Security

Supabase Row Level Security is enabled.

Public website visitors are allowed to:

```text
INSERT
```

new booking requests.

They are not given public permission to:

```text
SELECT
UPDATE
DELETE
```

booking records.

This prevents normal website visitors from retrieving or modifying stored bookings.

---

## Insert Policy

Public bookings must satisfy:

```text
status = pending
```

and:

```text
privacy_accepted = true
```

before the database accepts them.

---

## Credentials

The browser uses only browser-safe Supabase configuration.

Frontend configuration is stored in:

```text
booking-config.js
```

Never place private credentials inside frontend files.

Do not expose:

```text
Supabase service-role key
Supabase secret key
Database password
Resend API key
Private server credentials
```

inside:

```text
index.html
courses.html
pricing.html
about.html
booking.html
confirmation.html
script.js
booking-config.js
```

---

## Supabase Setup

The project contains:

```text
supabase-setup.sql
```

This file defines the intended booking-table structure, validation constraints, permissions and Row Level Security configuration.

For a completely new Supabase project, the SQL setup can be used to create the booking table.

For an already-existing database, schema changes should be applied carefully through the Supabase SQL Editor rather than deleting existing booking data.

---

## Project Structure

```text
Alice Malouhi/
│
├── assets/
│   ├── alice-malouhi-mark.webp
│   └── brand.css
│
├── index.html
├── courses.html
├── pricing.html
├── about.html
├── booking.html
├── confirmation.html
│
├── style.css
├── script.js
├── booking-config.js
│
├── supabase-setup.sql
│
└── README.md
```

---

## Pages

### `index.html`

The main landing page.

Includes:

- Arabic lesson hero
- Arabic lesson overview
- Teaching approach
- Pricing preview
- Alice introduction
- Booking call-to-action
- Contact information

---

### `courses.html`

Dedicated Arabic lessons page.

Although the public service currently contains only one teaching language, the filename remains:

```text
courses.html
```

to preserve the existing website structure and internal links.

---

### `pricing.html`

Displays the available Arabic lesson pricing plans.

Current plans:

```text
Intro Session
Single Lesson
Progress Package
Commit Package
```

---

### `about.html`

Contains Alice Malouhi's professional biography.

This page may reference French because French forms part of Alice's:

- Education
- Language background
- Previous professional experience
- Previous teaching experience

These references are biographical and are intentionally preserved.

The public lesson service remains:

```text
Arabic only
```

---

### `booking.html`

The Arabic lesson request form.

The visitor selects:

- Package
- Level
- Goal
- Date
- Time
- Contact details

The lesson language is fixed to:

```text
Arabic
```

---

### `confirmation.html`

Displays information after a successful booking submission.

The request remains:

```text
Pending
```

until Alice confirms the appointment.

---

## `script.js`

The JavaScript file controls:

- Fullscreen menu
- Page transitions
- Scroll reveal animations
- Smooth internal navigation
- About-page section tracking
- Booking calendar generation
- URL package preselection
- Live booking summary
- Booking reference generation
- Supabase communication
- Booking submission
- Confirmation-page data
- Input safety helpers

The booking language is hardcoded as:

```javascript
const language = "Arabic";
```

This prevents the booking form from submitting French as a lesson language.

---

## `booking-config.js`

This file contains browser-safe Supabase connection settings.

Structure:

```javascript
window.ALICE_BOOKING_CONFIG = {
    supabaseUrl: "SUPABASE_PROJECT_URL",
    supabasePublishableKey: "PUBLIC_PUBLISHABLE_KEY",
    tableName: "bookings"
};
```

Only public browser-safe credentials belong here.

---

## `style.css`

The stylesheet contains the complete visual system for:

- Global layout
- Navigation
- Fullscreen menu
- Home page
- Arabic lesson cards
- Pricing
- About page
- Booking interface
- Confirmation interface
- Desktop layouts
- Tablet layouts
- Mobile layouts
- Animations
- Reduced-motion support

The current visual direction is:

```text
Premium
Minimal
Editorial
Warm
Professional
```

---

## Branding

### Midnight Navy

```text
#111827
```

### Warm Ivory

```text
#F7F4EE
```

### Soft Sand

```text
#E9E2D8
```

### Muted Gold

```text
#C49A5A
```

### Champagne

```text
#E3C9A6
```

---

## Typography

### Editorial Font

```text
Cormorant Garamond
```

Used primarily for:

- Large headings
- Editorial titles
- Arabic presentation cards
- Premium typography elements

### Interface Font

```text
Manrope
```

Used primarily for:

- Navigation
- Buttons
- Labels
- Forms
- Interface text

---

## Brand Asset

The current AM brand mark is:

```text
assets/alice-malouhi-mark.webp
```

---

## Local Development

The project can run directly using:

```text
Visual Studio Code
```

with:

```text
Live Server
```

Example local address:

```text
http://127.0.0.1:5500/
```

No npm installation is required.

No build command is required.

---

## Development Workflow

Typical local workflow:

```text
1. Open the Alice Malouhi folder in VS Code
2. Open index.html
3. Start Live Server
4. Test the website in the browser
5. Use Ctrl + F5 after CSS / JS changes
```

---

## Public Contact

**Alice Malouhi**

Online Arabic Lessons

Email:

```text
malouhialice@gmail.com
```

Phone:

```text
+30 698 081 1711
```

Public location:

```text
Athens, Greece
```

---

## Email Automation

Automatic booking emails are not required for the frontend booking system to save requests in Supabase.

A future production version may use:

```text
Supabase Edge Function
        ↓
Resend
        ↓
Alice / Student confirmation emails
```

Private Resend credentials must remain server-side.

---

## Current Production Direction

The service is now:

```text
ARABIC LESSONS ONLY
```

The website should not present French as a currently bookable lesson.

French may appear only as part of Alice's professional biography and educational background.

---

## Current Status

Implemented:

- Premium responsive interface
- Arabic-only service direction
- Arabic homepage
- Arabic lessons page
- Pricing page
- About Alice page
- Booking page
- Confirmation page
- Responsive navigation
- Fullscreen menu
- Page transitions
- Scroll animations
- Booking calendar
- Package selection
- Level selection
- Goal selection
- Preferred date selection
- Preferred time selection
- Contact details
- Privacy acceptance
- Unique booking reference
- Supabase booking storage
- Pending booking state
- Arabic-only booking payload
- Database validation
- Row Level Security
- Mobile responsive design

---

## Next Production Checks

Before final launch, verify:

```text
Homepage
Arabic Lessons page
Pricing page
About page
Booking page
Confirmation page
Desktop navigation
Mobile navigation
All links
Supabase insert
Booking reference
Responsive layout
Contact links
Email links
Phone links
```

After the interface and booking flow are fully verified, production work may continue with:

```text
Final domain
DNS
Email sender domain
Resend
Supabase Edge Function
SEO
Analytics
Privacy / legal pages
Final QA
```

---

© 2026 Alice Malouhi

---

## Frontend script organization

- `script.js`: shared navigation, page transitions, and scroll effects.
- `assets/js/booking.js`: legacy booking calendar, form, and Supabase submission; loaded only on `booking.html`.
- `assets/js/confirmation.js`: confirmation-page display; loaded only on `confirmation.html`.

The existing booking backend is unchanged. Review the external booking provider before removing this legacy flow.
Finalize canonical URLs, sitemap, privacy information, and hosting security headers before production.

## Privacy policy — draft / release gate

- `privacy.html` is a Greek-language draft linked from all page footers and the booking form; the legacy `privacy_accepted` field now represents acknowledgment of the notice, not marketing consent.
- Before deployment: confirm the actual legal controller and contact details, lawful bases, retention/deletion schedule, minor-student policy, actual hosting/database/email providers, DPAs and transfer safeguards; review cookies and browser storage. Consider self-hosting Google Fonts with the applicable licences.
- Update this notice and remove its draft banner/noindex only after approval and final Setmore/Stripe/video integration, provider configuration, and privacy review. Do not treat this draft as proof of GDPR compliance.

## Terms and conditions — draft / release gate

- `terms.html` documents the current lesson offerings, pending-request flow and planned Setmore/Stripe integration. Linked from all footers and the booking form; no binding terms acceptance is collected for this draft.
- Before online sales: confirm legal trader identity, address, applicable taxes and full price, invoicing, contract formation, package expiry/credit rules, minors, cancellation/refunds and applicable consumer rights with the provider and legal adviser.
- Implement checkout disclosure, explicit payment obligation, applicable early-performance/withdrawal acknowledgments, durable confirmation and an accessible online withdrawal function where required (Directive 2011/83/EU as amended, Art. 11a; Greek Law 5317/2026, Art. 69). Review compatibility with Setmore and Stripe before going live. A mailto link or draft policy alone does not implement this function.
- Legal reference: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A02011L0083-20260927
- Keep draft/noindex until approved and aligned with the actual production process.

## Cancellation and refund policy — draft / release gate

- `refund-policy.html` is linked from all page footers, terms and the booking form. No refund processing or automatic penalties have been enabled.
- Proposed commercial defaults, pending Alice's explicit approval: free rescheduling at least 24 hours before a lesson; case-by-case late cancellations/no-shows; replacement or refund for provider cancellation; proportional refunds for unused package lessons based on the actual paid package price; no automatic expiry or forfeiture.
- Confirm Intro credit allocation, cancellation and no-show rules, package expiry, consumer withdrawal, partial refund calculations, rounding, accounting, refund method and technical enforcement before live payments. Implement the applicable statutory withdrawal function, durable receipt, and early-service acknowledgments; keep contractual refunds separate from legal withdrawal rights.
- Keep noindex and draft label until approved. Legal basis: Directive 2011/83/EU and Greek consumer law 2251/1994, as amended.

## Stripe preparation — Phase 5

See [Stripe preparation and payment test plan](docs/stripe-preparation.md). Native Setmore payments are planned for Phase 9; no live payment links, keys, or payment functionality have been added. Package entitlement design remains a release gate for Phase 6.

## Lesson packages — Phase 6

See [Prepaid lesson packages design and provider verification](docs/lesson-packages.md). Native Setmore credit redemption is not verified; no live packages or custom backend are enabled. Provider choice and successful entitlement tests are release gates before selling packages.

## Accounting — Phase 7

See [Accounting, AADE and myDATA preparation](docs/accounting-mydata.md). The proposed manual receipt workflow requires accountant approval, including VAT, fiscal document types/timing, payment integration and refunds. No tax accounts or automated issuance are connected. This approval remains a live-payment release gate.

## Theme and palette

The shared stylesheet now uses warm ivory, deep green-charcoal and bronze. The Light/Dark toggle is present on every page; `assets/js/theme.js` follows the OS preference until the user chooses a mode, saves only `alice-theme` (`light` or `dark`) locally, and synchronizes tabs. The early local script avoids a theme flash. No tracking or booking data is stored by this feature. Review theme colors, mobile header, form states, and accessibility in real browsers before launch.

## Editorial motion and interactions

Cross-document CSS View Transitions progressively enhance same-origin navigation, with immediate native navigation where unsupported. The previous scripted navigation delay was removed. Theme switching animates colors only on explicit toggles. Shared styles add menu stagger, icon crossfades, CTA sheen, arrow and press feedback, form selection and card hover feedback, and a decorative CSS hero motif. Hover effects are scoped to fine pointers and motion honors reduced-motion preferences. No external assets or animation dependencies. Static CI does not verify visual timing or browser rendering; check both themes, mobile layout, form states, back/forward navigation and keyboard focus in real browsers.

## Editorial typography

The shared type system uses EB Garamond for editorial headings, Inter for Greek/Latin body text and interface controls, and Noto Naskh Arabic for Arabic script. Google Fonts requests use variable weight ranges with display=swap; no font binaries are committed. Arabic markup keeps RTL and language tags. Form fields use 16px text, small labels and body text have improved sizes, and headings have increased line-height with mobile sizing. Check font rendering, glyphs, wrapping, zoom and booking cards in both themes on real devices.

## Responsive layout rhythm

Shared spacing tokens coordinate section padding, gutters, headings, card insets and grid gaps. Cards use responsive minimum heights rather than oversized blank surfaces; prices and CTAs have consistent spacing. The booking calendar and time slots use compact two-column layouts on phones, and the summary follows the form in document order on small screens. Desktop retains its sticky summary. The typography, palette, content, payment flow and motion behavior are unchanged. Verify narrow widths, 200% zoom, keyboard order, long Greek labels, both themes, and booking summary behavior in browser QA before launch.

## Custom iconography and reading progress

Original inline SVG line icons are used for lesson steps, learning methods, pricing plans, profile facts, booking headings and confirmation details. All are decorative (aria-hidden, not focusable). A geometric ornament is rendered in CSS, and a shared reading progress line uses passive scroll events and requestAnimationFrame with ResizeObserver for dynamic content. No external icon libraries or image requests. Motion and the indicator respect reduced-motion preferences. Verify layout and progress behavior on real browsers.

## Browser visual QA

`tests/browser_qa.py` uses Chromium in CI with twelve portrait/landscape viewport sizes from 320×568 to 3840×2160 and both themes, captures screenshots of nine pages, checks header geometry, visible H1s, theme persistence, menu focus/keyboard, scroll progress and a mock booking/confirmation. External requests are intercepted, including the booking POST; no production database records are created. Google Fonts requests are blocked in this offline suite, so typography with actual downloaded fonts and screenshot review, other browsers, real-device and live integrations remain manual release checks. Screenshots are CI artifacts, retained seven days.

## Multi-device responsive final pass

Adaptive header height, dynamic mobile viewport menu, fluid headings, touch-sized controls, tablet grids, compact laptop booking layout and capped wide-monitor content. Browser QA now covers 12 viewport sizes × 9 pages × 2 themes (216 planned screenshots), detects horizontal page overflow and key content outside the viewport, and checks menu focus after opening. Fixed the menu visibility transition/focus timing failure from CI run 47409144459; actual passing results still need to be verified. No changes to payments or data storage.

## Refined iconography

Replaced the earlier custom line icons with official Bootstrap Icons v1.13.1 SVG paths, using predominantly solid pictograms and no icon frames. Removed repeated icons from miniature price cards. The theme toggle uses the same upstream icon family. Local inline SVGs preserve theme color, decorative accessibility attributes and require no CDN, icon font or JavaScript library. Upstream: https://github.com/twbs/icons/tree/v1.13.1; MIT license retained in `licenses/bootstrap-icons-MIT.txt`. Logo, navigation, prices, booking logic and responsive breakpoints unchanged. Browser QA and manual visual review remain necessary.
