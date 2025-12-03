import React, { useState, useEffect } from 'react'
// product payment handled by PaymentModal -> services/payment
import PaymentModal from './PaymentModal'
import { checkInsuranceCoverage } from '../../services/insurance'
import type { InsuranceCoverage } from '../../services/insurance'

export interface Product {
  id: string
  name: string
  price: string
  description?: string
  rating?: number
  pharmacies?: string[]
  substitutes?: string[]
}

const ProductCard: React.FC<{ product: Product; onAdd: (id: string) => void }> = ({ product, onAdd }) => {
  const [coverage, setCoverage] = useState<InsuranceCoverage | null>(null);
  const [coverageLoading, setCoverageLoading] = useState(false);

  useEffect(() => {
    const fetchCoverage = async () => {
      setCoverageLoading(true);
      try {
        const result = await checkInsuranceCoverage(product.id);
        setCoverage(result.coverage);
      } catch (error) {
        console.error('Failed to fetch insurance coverage:', error);
      } finally {
        setCoverageLoading(false);
      }
    };

    fetchCoverage();
  }, [product.id]);

  const getCoverageDisplay = () => {
    if (coverageLoading) return { text: 'Checking...', color: '#6b7280' };
    if (!coverage) return { text: 'Coverage unknown', color: '#6b7280' };

    switch (coverage.status) {
      case 'covered':
        return { text: `Covered (${coverage.coveragePercentage}%)`, color: '#10b981' };
      case 'partial':
        return { text: `Partial (${coverage.coveragePercentage}%)`, color: '#f59e0b' };
      case 'not-covered':
        return { text: 'Not covered', color: '#ef4444' };
      default:
        return { text: 'Coverage unknown', color: '#6b7280' };
    }
  };

  const coverageDisplay = getCoverageDisplay();

  // reference onAdd so TypeScript counts it as used (passed down to PayAndAddButton)
  void onAdd
  return (
    <div style={{ background: '#fff', padding: 12, borderRadius: 10, border: '1px solid #e5e7eb', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
      <div style={{ width: 80, height: 80, borderRadius: 8, background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{product.name.split(' ')[0]}</div>
      <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700 }}>{product.name}</div>
          <div style={{ color: '#10b981', fontWeight: 800 }}>{product.price}</div>
          <div style={{ color: '#6b7280', fontSize: '.9rem', marginTop: 6 }}>{product.description ?? 'No description available.'}</div>
          <div style={{ fontSize: '.85rem', marginTop: 4, color: coverageDisplay.color }}>
            Insurance: {coverageDisplay.text}
          </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
          <div style={{ fontSize: '.85rem', color: '#6b7280' }}>{product.pharmacies?.length ?? 0} stores</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <PayAndAddButton product={product} onAdd={onAdd} label="Buy Now" />
          </div>
        </div>
        {/* Payment errors are handled inside modal; nothing to show here */}
      </div>
    </div>
  )
}

export default ProductCard

const PayAndAddButton: React.FC<{ product: Product, onAdd: (id:string)=>void, label?: string }> = ({ product, onAdd, label }) => {
  const [open, setOpen] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  const handleSuccess = (res: any) => {
    setSuccessMsg(`Paid — ${res.transactionId ?? 'txn'}`)
    setProcessing(true)
    // wait a short bit then add to cart
    setTimeout(() => {
      onAdd(product.id)
      setProcessing(false)
      setOpen(false)
    }, 400)
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <button onClick={() => setOpen(true)} disabled={processing} style={{ padding: '8px 10px', borderRadius: 6, border: 'none', background: '#ef4444', color: 'white' }}>
        {processing ? 'Processing...' : (label ?? 'Pay & Add')}
      </button>
      {successMsg && <div style={{ color: '#10b981', fontSize: '.8rem' }}>{successMsg}</div>}
      <PaymentModal open={open} amountCents={Math.round(parseFloat(product.price.replace('₵',''))*100)} onCancel={() => setOpen(false)} onSuccess={handleSuccess} />
    </div>
  )
}
