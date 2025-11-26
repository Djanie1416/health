# Pay-before-add (E-Pharmacy) — Design

Last updated: 2025-11-26

Goal: require a user to complete payment for a product before it is added to the shopping cart.

Supported payment methods (MVP):
- Credit / debit card (Stripe-compatible flow simulation)
- Mobile money (MOMO) across major networks (e.g., MTN, Vodafone, Airtel) — simulate network collection + confirmation.

Principles
- Payment first protects against fraud or misuse and simplifies logistics when the e-pharmacy requires payment to reserve stock.
- The UI must clearly show price, method selection, and confirmation before adding the item to cart.
- Security: do not store full card details; use tokenized receipts or ephemeral mock tokens for MVP.

High-level flow (frontend)
1. User clicks "Pay & Add" on a product card.
2. Payment modal opens; user chooses method (Credit Card | Mobile Money) and enters details.
3. Frontend validates inputs client-side and posts to payment microservice / mock service.
4. Payment service responds with success or failure.
   - On success -> add product to cart, show receipt and update order flow.
   - On failure -> show a friendly error and allow retry or method switch.

Backend / service responsibilities (MVP mock)
- Accept payment requests and simulate processing latency / network confirmation.
- Return consistent shapes: { success: boolean, transactionId?: string, message?: string }
- Support basic error conditions: insufficient funds, network error, invalid details.

UX details
- Card form: card number (masked), cardholder name, expiry, CVC. Use client-side input masks and basic Luhn check.
- Mobile money: choose network, enter mobile number, send OTP-like confirmation (simulated) or immediate success for mock.
- Keep modal small and focussed; show spinner during processing and the final status screen.

Security & privacy
- Never store card/CVC in persistent storage; only show a payment receipt/token.
- Use HTTPS and tokenization for real-world production. For MVP keep logic in a mock service inside the frontend/repo.

Implementation plan
- Add a small mock payment service: src/services/payment.ts
- Implement PaymentModal component: src/components/epharmacy/PaymentModal.tsx
- Update ProductCard to show "Pay & Add" and open modal. On success call onAdd(productId).
- Add tests / demo: e-pharmacy and prescriptions pages should use the new flow.

Acceptance criteria for MVP
- Clicking Pay & Add requires user to pick CC or MOMO and successfully process before onAdd runs.
- The mock service simulates success and failure cases.
- Build is clean (no TypeScript errors) and E2E flow is navigable locally.
