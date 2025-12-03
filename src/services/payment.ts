export type PaymentMethod = 'card' | 'momo'

export type MomoNetwork = 'mtn' | 'vodafone' | 'airteltigo' | 'other'

export type PaymentResult = {
  success: boolean
  transactionId?: string
  message?: string
}

function randomDelay(min = 300, max = 1200) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// Simulate validation for card (basic Luhn-like length check)
function validateCard(cardNumber: string, cvc: string, expiry: string) {
  if (!/^[0-9]{13,19}$/.test(cardNumber.replace(/\s+/g, ''))) return { ok: false, message: 'Invalid card number' }
  if (!/^[0-9]{3,4}$/.test(cvc)) return { ok: false, message: 'Invalid CVC' }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) return { ok: false, message: 'Invalid expiry (MM/YY)' }
  return { ok: true }
}

// Process a mock credit card payment
export async function processCardPayment(amountCents: number, cardNumber: string, cardholder: string, expiry: string, cvc: string): Promise<PaymentResult> {
  await new Promise(res => setTimeout(res, randomDelay()))
  const v = validateCard(cardNumber, cvc, expiry)
  if (!v.ok) return { success: false, message: v.message }

  // Simulate low chance of failure
  if (Math.random() < 0.08) return { success: false, message: 'Card declined by issuer' }

  // include amount and masked holder for better dummy record
  const masked = cardNumber.slice(-4).padStart(cardNumber.length, '*')
  const initials = cardholder.split(' ').map((p)=>p[0]).join('').toUpperCase().slice(0,4) || 'NA'
  return { success: true, transactionId: `CARD-${amountCents}-${initials}-${Date.now()}-${masked.slice(-4)}`, message: `Payment successful for ${cardholder}` }
}

// Process a mock mobile money payment
export async function processMomoPayment(amountCents: number, network: MomoNetwork, phoneNumber: string): Promise<PaymentResult> {
  // Simulate network latency + potential provider delay
  await new Promise(res => setTimeout(res, randomDelay(500, 3000)))

  if (!/^[0-9]{8,15}$/.test(phoneNumber.replace(/\D/g, ''))) return { success: false, message: 'Invalid phone number' }

  // Simulate provider reject rates
  if (Math.random() < 0.06) return { success: false, message: 'MOMO payment failed / rejected' }

  return { success: true, transactionId: `MOMO-${network}-${amountCents}-${Date.now()}`, message: 'MOMO payment confirmed' }
}

export async function processRefund(transactionId: string, amountCents: number, reason: string): Promise<PaymentResult> {
  await new Promise(res => setTimeout(res, randomDelay()))
  if (Math.random() < 0.05) return { success: false, message: 'Refund processing failed' }
  return { success: true, transactionId: `REFUND-${transactionId}-${Date.now()}`, message: 'Refund processed successfully' }
}

export default { processCardPayment, processMomoPayment, processRefund }
