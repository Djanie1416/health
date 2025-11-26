import React, { useState } from 'react'
import { processCardPayment, processMomoPayment } from '../../services/payment'
import type { PaymentResult, MomoNetwork } from '../../services/payment'

type Props = {
  open: boolean
  amountCents: number
  onCancel: () => void
  onSuccess: (res: PaymentResult) => void
}

const PaymentModal: React.FC<Props> = ({ open, amountCents, onCancel, onSuccess }) => {
  const [method, setMethod] = useState<'card'|'momo'>('card')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Card fields
  const [cardNumber, setCardNumber] = useState('4111111111111111')
  const [cardholder, setCardholder] = useState('John Doe')
  const [expiry, setExpiry] = useState('12/30')
  const [cvc, setCvc] = useState('123')

  // Momo fields
  const [network, setNetwork] = useState<MomoNetwork>('mtn')
  const [phone, setPhone] = useState('233501234567')

  if (!open) return null

  const doCard = async () => {
    setLoading(true); setError(null)
    try {
      const res = await processCardPayment(amountCents, cardNumber.replace(/\s/g, ''), cardholder, expiry, cvc)
      if (res.success) onSuccess(res)
      else setError(res.message ?? 'Payment failed')
    } catch (e) { setError('Unexpected processor error') }
    setLoading(false)
  }

  const doMomo = async () => {
    setLoading(true); setError(null)
    try {
      const res = await processMomoPayment(amountCents, network, phone)
      if (res.success) onSuccess(res)
      else setError(res.message ?? 'MOMO failed')
    } catch (e) { setError('Unexpected network error') }
    setLoading(false)
  }

  return (
    <div style={{ position: 'fixed', left: 0, top: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => !loading && onCancel()} />
      <div style={{ width: 520, borderRadius: 12, background: 'white', padding: 18, boxShadow: '0 10px 30px rgba(0,0,0,0.25)', zIndex: 2001 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>Pay to add product</h3>
          <div style={{ fontSize: '.9rem', color: '#6b7280' }}>{`Amount: ₵${(amountCents/100).toFixed(2)}`}</div>
        </div>

        <div style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setMethod('card')} style={{ flex: 1, padding: 8, borderRadius: 8, border: method==='card' ? '2px solid #111827' : '1px solid #e5e7eb', background: method==='card' ? '#f8fafc' : 'white' }}>Credit / Debit Card</button>
            <button onClick={() => setMethod('momo')} style={{ flex: 1, padding: 8, borderRadius: 8, border: method==='momo' ? '2px solid #111827' : '1px solid #e5e7eb', background: method==='momo' ? '#f8fafc' : 'white' }}>Mobile Money</button>
          </div>

          {method==='card' ? (
            <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 8 }}>
              <input value={cardNumber} onChange={e=>setCardNumber(e.target.value)} placeholder="Card number" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <input value={cardholder} onChange={e=>setCardholder(e.target.value)} placeholder="Name on card" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <input value={expiry} onChange={e=>setExpiry(e.target.value)} placeholder="MM/YY" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <input value={cvc} onChange={e=>setCvc(e.target.value)} placeholder="CVC" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 8, marginTop: 8, justifyContent: 'flex-end' }}>
                <button onClick={onCancel} disabled={loading} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb' }}>Cancel</button>
                <button onClick={doCard} disabled={loading} style={{ padding: '8px 12px', borderRadius: 8, border: 'none', background: '#ef4444', color: 'white' }}>{loading ? 'Processing...' : 'Pay & Add'}</button>
              </div>
            </div>
          ) : (
            <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
              <select value={network} onChange={(e)=>setNetwork(e.target.value as MomoNetwork)} style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }}>
                <option value="mtn">MTN</option>
                <option value="vodafone">Vodafone</option>
                <option value="airteltigo">AirtelTigo</option>
                <option value="other">Other</option>
              </select>
              <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Mobile number (example: 233501234567)" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button onClick={onCancel} disabled={loading} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb' }}>Cancel</button>
                <button onClick={doMomo} disabled={loading} style={{ padding: '8px 12px', borderRadius: 8, border: 'none', background: '#ef4444', color: 'white' }}>{loading ? 'Processing...' : 'Pay & Add (MOMO)'}</button>
              </div>
            </div>
          )}

          {error && <div style={{ marginTop: 8, color: '#ef4444' }}>{error}</div>}
        </div>
      </div>
    </div>
  )
}

export default PaymentModal
