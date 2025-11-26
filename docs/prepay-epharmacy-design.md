# Pre-pay-before-Add — E-Pharmacy Design

Last updated: 2025-11-26

Overview
--------
This document describes a pay-first flow for the E-Pharmacy where users pay for individual products before they are added to the cart or reserved for fulfilment. It covers frontend UX, backend flows, API surface, data model changes, security and rollout suggestions.

User flows
----------
1) Pay & Add (primary):
   - User clicks "Pay & Add" on a product card.
   - Frontend starts a payment flow (modal or redirect) using a payment gateway (Stripe, PayPal, M-Pesa, Paystack etc.).
   - On successful payment confirmation, the backend creates a paid reservation and returns a reservation id.
   - Frontend adds the paid reservation to user's cart as a paid item (or moves straight to fulfillment flow if desired).

2) Authorization-first (inventory check):
   - Frontend asks the backend to create a Payment Intent / Authorization.
   - Backend reserves stock for the intent for a short TTL (e.g., 15 min), then finalizes capture once inventory confirmed.

API endpoints (examples)
------------------------
- POST /api/payments/create-intent
  - Body: {userId, productId, qty, amount_cents, currency, capture: boolean}
  - Backend returns a clientSecret or redirect URL from the payment gateway.

- POST /api/payments/confirm
  - Body: {intentId, gatewayResult} -> Backend verifies the gateway and returns a paymentReference.

- POST /api/reservations
  - Body: { userId, productId, qty, paymentReference } -> returns {reservationId, ttl, status: paid}

- POST /api/cart/add-paid
  - Body: { userId, reservationId } -> adds a paid item into the user's cart or PaidItems list.

Data model additions
--------------------
- Reservation: { id, userId, productId, qty, price_cents, paymentReference, status: paid|captured|released|refunded, expiresAt, createdAt }

Backend responsibilities
------------------------
- Payment service: interfaces with provider for intent creation, confirmation, capture and refunds.
- Reservations service: atomic update that links a successful payment to inventory reservation and TTL.
- Cart service: accepts reservationId to add paid items; records order when user confirms fulfilment.

Frontend UX guidelines
----------------------
- On "Pay & Add" show a clear payment modal and explain you are paying first.
- Provide a status page showing reservation id, payment reference and expiry time.
- Allow users to view and refund/rescind paid reservations if allowed by policy.

Security & compliance
---------------------
- Use hosted payment forms (Stripe Elements) so the application never handles raw card data (PCI-DSS scope minimization).
- Store only needed metadata + payment references.
- Add audit logs for all payment/reservation transitions.

Edge-cases & resilience
------------------------
- TTL holds expire automatically and release reserved inventory.
- If capture fails after authorization, refund or release resources and notify user.

Monitoring & metrics
--------------------
- Monitor authorization → capture success rate, reservation TTL expirations, refund rates and payment errors.

POC Implementation (recommended steps)
-------------------------------------
1) Add mock payment service in front-end for testing (simulate success/failure).
2) Add `Pay & Add` button on product component that calls the mock service, then calls reservation endpoint (stub) and adds to cart.
3) Extend the app's cart UI to show paid items differently from unpaid items and allow refund/cancel operations in prototype.
