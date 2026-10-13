# Alice Malouhi — Online Arabic Lessons

Premium website and online lesson-request platform for **Alice Malouhi**, focused exclusively on online Arabic lessons.

The project combines a responsive editorial website with a functional booking flow, Supabase database integration and booking confirmation experience.

---

## Current Service

The public teaching service offered by the website is now:

- **Online Arabic Lessons**

French is **not** offered as a lesson option in the website or booking flow.

Alice's professional biography remains unchanged. Her CV/background may still reference Arabic, French, Greek and English, as well as her French-language education and previous teaching/translation experience.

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
- Dedicated Arabic lesson page
- Pricing section
- About Alice / professional background
- Contact section
- Mobile-friendly layout

### Booking System

Users can submit an Arabic lesson request by selecting:

- Lesson plan
- Current level
- Learning goal
- Preferred date
- Preferred time
- Name
- Email
- Phone
- Contact preference
- Additional message

The language is fixed to **Arabic** throughout the booking flow.

The booking system also includes:

- Dynamic booking summary
- Unique booking reference
- Confirmation page
- Pending confirmation status
- Form validation
- Privacy acceptance
- Supabase database storage

---

## Pricing

| Plan | Duration | Price |
|---|---:|---:|
| Intro Session | 30 minutes | €10 |
| Single Lesson | 60 minutes | €20 |
| Progress | 4 × 60 minutes | €76 |
| Commit | 8 × 60 minutes | €144 |

If a student starts with the Intro Session and then chooses the Progress or Commit package, the current website communicates that the €10 Intro cost is deducted from the package.

---

## Technology

### Frontend

- HTML5
- CSS3
- Vanilla JavaScript

No frontend framework or npm build step is required.

### Backend Services

- Supabase
- PostgreSQL
- Supabase Edge Functions
- Resend

---

## Supabase Integration

Supabase stores lesson requests in:

```text
public.bookings
```

The frontend now always submits:

```text
language = Arabic
```

For fresh database setup, `supabase-setup.sql` defines the language constraint as Arabic-only.

For an already-created database, `arabic-only-migration.sql` can be used to change the existing language constraint.

The migration intentionally stops if non-Arabic records already exist, so historical data is not silently modified or deleted.

---

## Booking Data

A booking may contain:

```text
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

The application currently uses:

```text
language = Arabic
```

for every new booking request.

---

## Booking Status

New requests are created with:

```text
status = pending
```

A submitted request is **not automatically considered a confirmed lesson**.

The preferred date and time must still be confirmed by Alice.

---

## Security

The project follows these principles:

- Supabase Row Level Security enabled
- Public users can insert booking requests only
- Public SELECT access is not required
- Public UPDATE access is not required
- Public DELETE access is not required
- Private API keys are not stored in frontend code
- Booking language is forced to Arabic in frontend JavaScript
- Arabic-only database constraint is available
- Honeypot field provides basic bot protection
- Privacy acceptance is required before submission
- Resend API credentials belong in Supabase Edge Function secrets

Never place the following in frontend files:

```text
Supabase service-role keys
Supabase secret keys
Resend API keys
Database passwords
Private server credentials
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
├── supabase-setup.sql
├── arabic-only-migration.sql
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

Main landing page for the Arabic lesson service.

Includes:

- Arabic lesson hero
- Arabic lesson preview
- Teaching approach
- Pricing preview
- Alice introduction
- Booking CTA
- Contact information

---

### `courses.html`

Dedicated Arabic lessons page.

The filename remains:

```text
courses.html
```

so existing internal links continue to work.

The page now focuses exclusively on Arabic.

---

### `pricing.html`

Displays the available lesson plans for Arabic lessons.

Current plans:

```text
Intro Session
Single Lesson
Progress Package
Commit Package
```

---

### `about.html`

Professional biography of Alice Malouhi.

The language information and historical French-related education/work experience on this page are intentionally preserved because they are part of Alice's professional background.

French references inside the biography do **not** indicate that French lessons are currently offered.

---

### `booking.html`

Arabic-only lesson request form.

The user selects:

```text
Lesson package
Current level
Learning goal
Preferred date
Preferred time
Contact details
```

The lesson language is fixed automatically to:

```text
Arabic
```

---

### `confirmation.html`

Displayed after a successful booking request.

It can show:

```text
Booking reference
Language
Selected plan
Price
Duration
Preferred date
Preferred time
Pending confirmation status
```

The language is always displayed as:

```text
Arabic
```

---

## Pricing Details

### Intro Session

```text
Price: €10
Duration: 30 minutes
Lessons: 1
```

### Single Lesson

```text
Price: €20
Duration: 60 minutes
Lessons: 1
```

### Progress Package

```text
Price: €76
Duration: 4 × 60 minutes
Lessons: 4
```

### Commit Package

```text
Price: €144
Duration: 8 × 60 minutes
Lessons: 8
```

---

## Intro Credit

The website currently communicates the following rule:

If a student starts with the **€10 Intro Session** and later chooses the **Progress** or **Commit** package, the €10 Intro cost is deducted from the selected package.

---

## Branding

Current visual identity:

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

Main brand asset:

```text
assets/alice-malouhi-mark.png
```

---

## Local Development

The project uses plain HTML, CSS and JavaScript.

It can run directly through VS Code with Live Server.

Example local URL:

```text
http://127.0.0.1:5500/
```

No package installation is required.

No npm command is required.

No frontend build process is required.

---

## Supabase Configuration

Browser-safe Supabase configuration is stored separately in:

```text
booking-config.js
```

Example structure:

```javascript
window.ALICE_BOOKING_CONFIG = {
    supabaseUrl: "YOUR_SUPABASE_PROJECT_URL",
    supabasePublishableKey: "YOUR_PUBLIC_PUBLISHABLE_KEY",
    tableName: "bookings"
};
```

Only public/browser-safe Supabase configuration belongs in this file.

---

## Database Setup

For a completely new database, use:

```text
supabase-setup.sql
```

This creates the booking structure for the Arabic-only version.

For the existing project database, use:

```text
arabic-only-migration.sql
```

The migration updates the language constraint without deleting historical bookings.

---

## Email Integration

The project can use:

```text
Supabase Edge Functions
        ↓
Resend
        ↓
Booking Email
```

The booking email function is:

```text
send-booking-email
```

Private Resend credentials must remain stored as Supabase secrets.

Example:

```text
RESEND_API_KEY
```

This value must never be placed inside:

```text
index.html
booking.html
script.js
booking-config.js
```

---

## Booking Reference

Every successful request receives a reference similar to:

```text
AM-20261013-ABC123
```

The reference is stored with the booking and passed to the confirmation page.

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

Location:

```text
Athens, Greece
```

---

## Current Status

Completed:

- Arabic-only public service direction
- Arabic-only homepage
- Arabic-only courses page
- Arabic-only pricing content
- Arabic-only booking interface
- Arabic-only booking JavaScript
- Booking reference generation
- Supabase booking persistence
- Confirmation page
- Responsive interface
- Custom AM visual identity
- Navy / ivory / gold design system
- Cormorant Garamond + Manrope typography
- About / professional biography
- Mobile responsive design

Professional biography language information remains preserved independently from the lesson service.

---

## Future Production Work

Before final public launch, the project may still require:

- Final production domain
- Final DNS configuration
- Production email sender domain
- Final Resend configuration
- Booking email template refinement
- Availability management
- Legal / privacy content
- SEO metadata review
- Analytics configuration
- Final desktop and mobile QA

---

## Important Project Rule

The website currently offers:

```text
ARABIC LESSONS ONLY
```

French remains visible only where historically relevant inside Alice's professional biography and CV.

---

© 2026 Alice Malouhi.