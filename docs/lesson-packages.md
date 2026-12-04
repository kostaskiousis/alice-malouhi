# Lesson packages — Phase 6

Status: design and provider research only; no payment, entitlement or booking integration is active. Setmore remains the selected candidate until the owner decides otherwise.

## Product rules

| Package | One-time price (EUR) | Session count | Session length | Standard price per session |
| --- | ---: | ---: | ---: | ---: |
| Progress | 76 | 4 | 60 min | 19 |
| Commit | 144 | 8 | 60 min | 18 |

Eligible prior Intro purchase (€10) reduces the package payment to €66 or €134 once. Verify eligibility server-side or through an approved provider feature; never use a reusable public discount code. No recurring payment, automatic expiry, transfer, forfeiture or no-show charge is approved. Refund rules remain proposals in refund-policy.html.

## Provider evidence (checked 2026-12-04)

- Setmore supports recurring appointments, multiple services per appointment and Stripe payments. Its recurring payment documentation describes logging one appointment payment at a time; a recurring schedule is not a redeemable prepaid balance.
- Hidden service categories permit direct-link bookings, not proven identity-bound credit enforcement. Do not expose a free service URL as entitlement control.
- Setmore API v2 documents bookable slots and creating/updating/canceling bookings; Pro and approved API access are required. No verified native 4/8-credit redemption flow was found. Ask provider support for confirmation during Phase 9, including payment, balance limits, cancellation/restoration, authentication, and refund synchronization.
- Alternative for owner approval: Acuity Scheduling explicitly supports one-time packages with booking codes and a fixed number of appointments, Stripe, and Google Meet/Zoom. Confirm current plan, code security, refund/expiry behavior and legal checkout requirements before choosing it. No provider switch has been made.

## Preferred implementation sequence

1. Verify native package redemption with Setmore support, including self-service future booking, hard credit limit, and one-time purchase. If supported, configure and test that path.
2. If not, obtain owner decision: switch to a provider with native packs (recommended for low maintenance), or keep Setmore and develop a small managed backend with Stripe checkout, authenticated student portal, entitlement ledger, and approved Setmore API access.
3. Do not sell packages before the chosen flow passes all acceptance tests. Single lessons can be tested independently. Do not replace Supabase before the complete migration is verified. For a custom backend, a managed database remains necessary even if legacy booking tables are retired; migration/removal of Supabase requires a separate decision.

## Custom backend specification (fallback only, not implemented)

Use a cloud-hosted service, no always-on personal PC. Setmore remains authoritative for availability; Stripe is authoritative for payment; backend ledger is authoritative for credits. Use authenticated, verified account ownership; never trust browser-supplied prices, credit balances, or a redirect as proof of payment.

Records:
- purchase: internal ID, verified student ID, plan snapshot, amount in cents, currency EUR, unique Stripe payment reference, state, created timestamp.
- credit allocation: one unit per purchased session, linked purchase, state available / held / booked / consumed / retired.
- redemption: unique operation ID, credit ID, requested slot, provider booking ID (unique), state, timestamps.
- provider event receipt: unique provider event ID, processing status, minimal audit details. Verify Stripe signatures and deduplicate events.
- refund: unique provider refund ID, purchase ID, amount in cents, affected credits and state.

Only create credits after verified successful payment for expected amount and currency. Atomically claim one available credit; create appointment through Setmore API with a durable operation record; finalize only after verified booking success. On timeout, mark unresolved and reconcile before retrying or releasing the credit. Confirm API idempotency/lookup capability; if it cannot support safe reconciliation, do not automate booking retries. Expired holds require provider status reconciliation. Cancellation releases credit only after provider cancellation is confirmed and approved policy permits. Rescheduling retains the original credit. Refunds retire affected credits only via a reconciled, audited process. Block new redemptions while a refund/dispute is unresolved. Restrict access by student identity, enforce least privilege, preserve audit history, and avoid storing card data. Retention and deletion must follow approved policy.

Example: Progress paid -> 4 available; reserve one -> 3 available + 1 booked; attend -> 3 available + 1 consumed. A second booking reduces available to 2. Fifth booking is rejected unless a credit is restored or a new purchase is made.

## Acceptance tests (pending)

- One verified €76/€144 payment grants exactly 4/8 credits; repeated webhook never adds credits.
- Failed, abandoned, refunded or disputed payment cannot grant new spendable credits.
- One confirmed booking consumes one available unit from the correct student's pack; fifth/ninth concurrent or sequential booking is refused.
- Two simultaneous requests for the last credit cannot overspend; two students competing for one slot cannot both confirm.
- Booking failure releases a hold only after confirming no booking exists; ambiguous provider timeout is reconciled.
- Eligible cancellation restores exactly one credit once; reschedule does not consume another; no-show follows approved policy.
- Refunds of unused credits reflect actual paid amount, reconcile cents, retire refunded units, and respect statutory withdrawal.
- Intro credit is validated and redeemed once, including simultaneous purchase attempts.
- Student cannot use another student's credits or bypass the limit via a hidden/public service link.
- Student can view own balance; confirmations contain date, timezone and meeting link; no sensitive data leaks.
- Legal acceptance, withdrawal, receipt and accounting procedures tested before live sales.

## Official sources

- https://support.setmore.com/en/articles/490941-how-to-take-a-payment-for-a-recurring-appointment
- https://support.setmore.com/en/articles/490980-how-to-let-customers-book-multiple-services-in-one-appointment
- https://support.setmore.com/en/articles/15742985-how-to-share-and-hide-a-service-category
- https://support.setmore.com/en/articles/579360-request-access-to-the-setmore-api
- https://developers.setmore.com/
- https://help.acuityscheduling.com/hc/en-us/articles/16676883484813-Set-up-edit-and-delete-packages
- https://help.acuityscheduling.com/hc/en-us/articles/29268134579085-Redeeming-package-gift-certificate-or-subscription-codes
- https://help.acuityscheduling.com/hc/en-us/articles/29337601548557-Using-integrations
