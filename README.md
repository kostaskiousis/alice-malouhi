# Alice Malouhi — Online French & Arabic Lessons

Premium website and online lesson-request platform for **Alice Malouhi**, focused on online French and Arabic lessons.

The project combines a modern editorial website with a functional booking flow, Supabase database integration and automated email delivery.

---

## Overview

The website is designed around two main services:

- French lessons
- Arabic lessons

Visitors can explore the available lessons, view pricing plans, learn more about Alice's professional background and submit an online lesson request.

The visual identity follows a premium editorial direction using:

- Midnight Navy
- Warm Ivory
- Muted Gold
- Champagne accents
- Cormorant Garamond
- Manrope

---

## Features

### Website

- Responsive desktop, tablet and mobile design
- Premium editorial user interface
- Custom Alice Malouhi branding
- Custom AM monogram
- Fullscreen navigation menu
- Page transitions
- Scroll reveal animations
- French and Arabic lesson sections
- Pricing section
- About Alice section
- Contact information
- Mobile-friendly layout

### Booking System

Users can submit a lesson request by selecting:

- Language
- Lesson plan
- Current level
- Learning goal
- Preferred date
- Preferred time
- Name
- Email
- Phone
- Additional message

The booking flow also includes:

- Dynamic booking summary
- Unique booking reference
- Confirmation page
- Pending confirmation status
- Form validation
- Privacy acceptance
- Database storage

---

## Pricing

Current lesson plans:

| Plan | Duration | Price |
|---|---:|---:|
| Intro Session | 30 minutes | €10 |
| Single Lesson | 60 minutes | €20 |
| Progress | 4 × 60 minutes | €76 |
| Commit | 8 × 60 minutes | €144 |

The current website also communicates that the Intro Session cost can be deducted when continuing with an eligible lesson package.

---

## Technology

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript

No frontend framework or build system is required.

### Backend Services

- Supabase
- PostgreSQL
- Supabase Edge Functions
- Resend

---

## Supabase Integration

Supabase is currently used for storing lesson requests.

The main table is:

```text
bookings
```

Each booking can contain information such as:

```text
booking_reference
created_at
language
plan
price
duration
preferred_date
preferred_time
name
email
phone
level
goal
message
status
privacy_accepted
```

New requests are stored with a pending status until the lesson is confirmed.

Row Level Security is used to control database access.

---

## Email Integration

Email delivery is handled through:

```text
Supabase Edge Functions
        ↓
Resend API
        ↓
Email
```

The Edge Function currently used for booking-related email delivery is:

```text
send-booking-email
```

Sensitive credentials such as the Resend API key are stored as Supabase Edge Function secrets and must never be exposed inside frontend JavaScript.

Example secret:

```text
RESEND_API_KEY
```

---

## Project Structure

```text
Alice Malouhi/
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
├── README.md
│
└── assets/
    ├── alice-malouhi-mark.png
    ├── alice-malouhi-cv-gr.pdf
    └── alice-malouhi-cv-en.pdf
```

---

## Pages

### `index.html`

Main landing page.

Contains:

- Hero section
- French / Arabic overview
- Course previews
- Lesson process
- Pricing preview
- Alice introduction
- Contact section

---

### `courses.html`

Detailed presentation of the available French and Arabic lessons.

---

### `pricing.html`

Displays the available lesson plans and prices.

---

### `about.html`

Professional background and experience of Alice Malouhi.

The public website intentionally avoids displaying sensitive personal information such as a full residential address or date of birth.

---

### `booking.html`

Interactive lesson-request form.

The page collects the information required to create a booking request and stores the request through Supabase.

---

### `confirmation.html`

Displayed after a successful lesson request.

Shows information such as:

- Booking reference
- Language
- Selected plan
- Price
- Duration
- Preferred date
- Preferred time
- Pending confirmation status

A submitted lesson request is **not automatically considered a confirmed appointment**.

Final date and time are confirmed after communication with Alice.

---

## Branding

Current brand direction:

```text
Midnight Navy
#111827

Warm Ivory
#F7F4EE

Soft Sand
#E9E2D8

Muted Gold
#C49A5A

Champagne
#E3C9A6
```

Typography:

```text
Editorial:
Cormorant Garamond

Interface:
Manrope
```

Brand asset:

```text
assets/alice-malouhi-mark.png
```

---

## Local Development

The project can run directly with a local development server.

For example, when using VS Code with Live Server:

```text
http://127.0.0.1:5500/
```

No package installation, npm command or frontend build step is required.

---

## Configuration

Frontend Supabase configuration is separated from the main application logic.

Example:

```javascript
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY";
```

Only browser-safe/public configuration should be placed in frontend files.

Never place private service keys or API secrets in:

```text
index.html
script.js
booking-config.js
```

Private credentials belong in secure server-side environments such as Supabase Secrets.

---

## Security

The project follows several basic security principles:

- Supabase Row Level Security
- Restricted database policies
- No private API keys in frontend code
- Resend API key stored as an Edge Function secret
- Form validation
- Honeypot field for basic bot protection
- Privacy acceptance before booking submission

Additional security and production hardening should be reviewed before the final public launch.

---

## Current Status

The project is currently under active development.

Completed:

- Core website interface
- Responsive design
- French and Arabic course pages
- Pricing interface
- About section
- Booking interface
- Supabase database integration
- Booking persistence
- Confirmation page
- Booking reference generation
- Supabase Edge Function
- Resend email test
- Custom visual identity
- Custom AM logo

Current focus:

- Final frontend visual refinement
- Consistency across all pages
- Mobile testing
- Booking-flow refinement
- Production preparation

Future production work may include:

- Final email templates
- Domain configuration
- Production DNS configuration
- Additional booking administration tools
- Availability management
- Privacy/legal pages
- Analytics
- SEO improvements

---

## Contact

**Alice Malouhi**

Online French & Arabic Lessons

Email:

```text
malouhialice@gmail.com
```

Phone:

```text
+30 698 081 1711
```

Location:

```text
Athens, Greece
```

---

## Project

Designed and developed as a custom website and lesson-booking experience for Alice Malouhi.

© 2026 Alice Malouhi.