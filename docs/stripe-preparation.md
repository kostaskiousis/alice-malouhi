# Stripe preparation — Phase 5

Status: preparation only. No live payments, Stripe account connection, products, payment links or webhooks have been created. Setmore is intentionally deferred to Phase 9.

## Pricing specification

All amounts are EUR, expressed in cents for any future API. One-time payments only; no recurring billing.

| Code | Service | Sessions | Minutes per session | Amount | Amount in cents |
| --- | --- | ---: | ---: | ---: | ---: |
| intro | Intro Session | 1 | 30 | €10 | 1000 |
| single | Single Lesson | 1 | 60 | €20 | 2000 |
| progress | Progress | 4 | 60 | €76 | 7600 |
| commit | Commit | 8 | 60 | €144 | 14400 |

Intro credit: after verifying eligible prior Intro payment, apply €10 once toward Progress (€66 remaining) or Commit (€134 remaining). Do not publish a reusable unrestricted discount code. Eligibility, redemption, and refund treatment require approval and testing. Prices must be confirmed as final consumer prices with the accountant.

## Integration decision

Use Setmore's native Stripe connection for single lessons. Customers choose an available time, complete payment, then receive confirmed booking. In Setmore: Payments > Stripe > Connect; then Payments > Settings > Booking Page payments, enable online payments and select Pay in full. Do not enable payments until release approval. Avoid separate public Stripe Payment Links for individual appointments: payment alone does not reserve a slot. No custom Stripe SDK or API keys are needed in the static website for native integration.

Packages: do not create a four-hour or eight-hour service or treat payment as a subscription. Phase 6 must decide how payment grants 4/8 credits, how a student redeems one credit against an available session, and how refunds/cancellations restore or retire credits. Verify if Setmore supports the necessary controls. If not, require a trusted server-side or managed entitlement ledger; do not use browser storage or a public free-booking link as proof of entitlement. Resolve before disabling Supabase.

## Account preparation (Alice performs in Stripe Dashboard)

- Open https://dashboard.stripe.com/register or use the existing merchant account. Country Greece only if it matches the legal establishment; verify entity type with accountant. EUR pricing.
- Confirm legal business name, activity, address, tax identity, authorized representative, bank payout details, support contact and statement descriptor. Submit verification directly to Stripe, never GitHub or chat.
- Enable MFA and least-privilege team access; review payment receipts, payouts, disputes, tax obligations and refunds.
- Prepare the catalogue above in a Stripe sandbox only if testing a standalone package-payment flow. For native Setmore service payments, configure prices in Setmore; do not create duplicate checkout routes.
- Stripe test environments are separate from live. Confirm whether native Setmore supports test credentials/sandbox before attempting end-to-end testing. Never enter test card numbers on a live checkout. If no sandbox integration exists, use a private controlled live verification only after explicit authorization, approved accounting handling and refund plan.

## Test matrix (not yet executed)

| ID | Scenario | Expected result |
| --- | --- | --- |
| PAY-01 | Single lesson, successful payment | €20 charged once; exactly one confirmed appointment, matching payment record and email |
| PAY-02 | Intro, successful payment | €10 charged once; 30-minute appointment |
| PAY-03 | Declined payment / failed SCA | No confirmed paid booking or entitlement |
| PAY-04 | Abandoned or timed-out checkout | Slot released; no orphan confirmed booking; reconcile any late successful payment |
| PAY-05 | Two students choose same slot | At most one confirmed appointment; no unreconciled duplicate charge |
| PAY-06 | Refresh/retry after payment | No duplicate payment, booking, or credits |
| PAY-07 | Progress / Commit purchase | Exact one-time amount; 4 / 8 credits after verified payment; subsequent reservations consume one credit each |
| PAY-08 | Eligible Intro discount | Correct €66 / €134 price; credit applied once |
| PAY-09 | Full and partial refund | Correct amount, matching payment and entitlement updates, required receipt adjustment |
| PAY-10 | Provider cancels / student reschedules | Approved cancellation rule applied; no double charge |
| PAY-11 | Payment succeeds but booking fails | Reconciliation and resolution/refund path; no misleading confirmation |
| PAY-12 | Dispute or chargeback | Review workflow and entitlement reconciliation; no automatic punitive rule |
| PAY-13 | Legal checkout and withdrawal | Final price, payment obligation, approved terms, applicable withdrawal/early-performance declarations, durable confirmation and statutory withdrawal function verified |

## Security and operations

Do not commit secret keys (including test secrets), webhook signing secrets, bank details, personal information or live payment credentials. Never collect card details in the existing form. If future custom webhooks are required, validate signatures using raw payload, enforce idempotency, verify amount/currency/provider status on the server, handle out-of-order events and reconcile provider references. A redirect or client-side success message is not evidence of payment.

## Release gates

- [ ] Merchant verification and accountant approval.
- [ ] Package entitlement design and Intro credit approved.
- [ ] Approved legal pages and checkout/withdrawal compliance.
- [ ] Setmore and Stripe connection verified, full-payment requirement enabled for approved flow, test matrix completed.
- [ ] Confirmation, refunds, reconciliation and accounting tested.
- [ ] Only after migration tests, retire the legacy Supabase flow and revoke obsolete public inserts.

## Official documentation

- https://support.setmore.com/en/articles/491006-stripe
- https://support.setmore.com/en/articles/491039-take-payments-from-your-booking-page
- https://support.setmore.com/en/articles/16014001-how-to-create-and-share-promo-codes-in-setmore
- https://stripe.com/global
- https://docs.stripe.com/testing
- https://docs.stripe.com/refunds
- https://docs.stripe.com/keys
