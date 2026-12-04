# Accounting and tax receipts — Phase 7

Status: technical and operational preparation only, reviewed 2026-12-04. No accountant has been consulted; no AADE, tax, Stripe or accounting account has been connected. Do not enable payments until the merchant and accountant approve the process.

## Proposed approach

Use Setmore for bookings and Stripe for payment processing. Start with manual issuance in AADE timologio/myDATAapp if the accountant confirms eligibility, document type, issuance timing and applicable rules (including retail fiscal mechanism/payment integration requirements). Otherwise use an approved electronic invoicing provider or the accountant's approved system. AADE timologio issues and transmits documents to myDATA; Stripe payment receipts and booking confirmations are not substitutes for Greek fiscal documents.

## Catalogue (existing advertised prices)

| Service | Advertised total EUR | Units |
| --- | ---: | ---: |
| Intro Session | 10 | 1 x 30 min |
| Single Lesson | 20 | 1 x 60 min |
| Progress | 76 | 4 x 60 min |
| Commit | 144 | 8 x 60 min |

Intro discount: €10 against an eligible later package purchase (€66 or €134 payable). Accountant must confirm correct treatment of the prior Intro sale, discount, tax base and document timing. Do not assume VAT exemption, tax rate, country of taxation or final gross/net allocation. All prices must be confirmed as final consumer prices before checkout.

## Accountant approval checklist

- [ ] Verify legal merchant identity, commencement of activity, applicable current KAD, tax registration and business bank account.
- [ ] Confirm whether the live Arabic teaching activity meets VAT exemption criteria under current Greek law (VAT Code Law 5144/2024 Art. 27 and applicable guidance); review location of customer, B2C/B2B and cross-border treatment separately.
- [ ] Confirm whether AADE timologio/myDATAapp can be used for these retail online payments, or an authorized provider/other approved method is required; check any POS/payment interconnection and 2026 electronic invoicing obligations.
- [ ] Determine correct document type, series, numbering, required customer data and issuance/transmission deadline for individual lessons, prepayment, lesson packs, unused credits, Intro discount, business customers and foreign customers. Do not assume that one receipt per payment or per session is universally correct.
- [ ] Confirm how Stripe fees, fee invoices (including any cross-border VAT obligations), disputes, chargebacks and bank payouts are booked.
- [ ] Determine correction/credit document requirements and timing for full/partial refunds, failed payments, cancelled sessions and duplicate charges.
- [ ] Approve retention period, access controls, secure transfer to accountant and handling of accounting records.
- [ ] Approve final prices, checkout disclosures and customer delivery of legal receipts.

## Operational workflow (proposed, not automated)

1. Verify successful payment in Stripe and match booking/order reference. A pending or declined payment or a browser redirect does not establish a successful sale.
2. Issue the correct fiscal document(s) at the accountant-approved statutory time in the approved application. Keep document series/number and myDATA MARK when applicable. Send/make the fiscal document available to the customer through an approved secure channel.
3. Reconcile payment, booking, fiscal document and eventual bank settlement. If payment succeeded but booking failed, flag for resolution and do not silently create a second charge.
4. For a refund, reconcile Stripe refund status/amount, the original fiscal document, any required correction/credit document and lesson credits. Do not delete the original transaction or issue duplicate corrective documents. Escalate pending/failed refunds.
5. Check transactions and unmatched items regularly, and provide accountant-approved periodic exports. Reconcile Stripe payout batches to actual bank credits; account for adjustments and timing differences separately.

## Private reconciliation record specification

Use a restricted accounting system or private ledger (not the public GitHub repository). Suggested fields: internal order ID, provider booking ID (if applicable), package/lesson code, payment timestamp and currency, Stripe payment reference, gross collected amount, refund reference/amount/status, actual fee, net Stripe balance movement, payout ID/date, bank settlement reference, fiscal document series/number/date, MARK if applicable, correction document reference, reconciliation status. Minimize customer identifiers; no full card numbers, credentials or sensitive lesson notes. Restrict access to authorized people and apply approved retention.

Illustrative arithmetic only, not a Stripe fee quote or tax calculation: gross payment €76.00, hypothetical fee €1.50, no refund => net processor balance movement €74.50 before other adjustments. The €74.50 is not automatically taxable revenue or profit. Payouts may combine transactions and adjustments; do not reconcile a single payment against a bank transfer blindly.

## Launch tests (pending)

- Successful €10/€20/€76/€144 purchase and discounted package: correct approved document(s), no duplication and correct customer delivery.
- Failed payment, abandoned checkout, late success, duplicate event: no accidental duplicate fiscal document; handle statutory issuance timing.
- Full/partial refund: correct fiscal correction, processor refund, credits, and reconciliation.
- Payout including multiple payments, fees and refunds: actual amounts reconcile to processor balance and bank statement.
- Business and foreign customer scenario: correct accountant-approved customer details and tax classification.
- Accounting service outage: approved recovery and reporting process, no missing or duplicate documents.

## Official references

- AADE timologio: https://www.aade.gr/timologio
- AADE myDATA: https://www.aade.gr/mydata
- AADE sales documents: https://aade.gr/exypiretisi-enimerosi/hristikoi-odigoi/enarxi-epiheirimatikis-drastiriotitas/ekdidomena-stoiheia-apo-tin-epiheirisi-parastatika
- AADE education VAT guidance E.2071: https://www.aade.gr/egkyklioi-kai-apofaseis/e-2071-14-05-2020 (older guidance; confirm current law)
- AADE electronic invoicing providers: https://www.aade.gr/mydata/parohoi-ypiresion-ilektronikis-timologisis
- Stripe reporting: https://docs.stripe.com/reports
- Stripe refunds: https://docs.stripe.com/refunds
