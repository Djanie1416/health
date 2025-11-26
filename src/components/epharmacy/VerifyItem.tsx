import React, { useState } from 'react'
import { detectFakeMedicine, type FMDSResult } from '../../services/fmds'

type Props = { open: boolean, onClose: () => void }

const VerifyItem: React.FC<Props> = ({ open, onClose }) => {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState<FMDSResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!open) return null

  const handleChoose = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0]
    if (f) {
      setFile(f)
      setResult(null)
      setError(null)
      try { setPreview(URL.createObjectURL(f)) } catch { setPreview(null) }
    }
  }

  const doDetect = async () => {
    if (!file) { setError('Please select or take a photo first'); return }
    setProcessing(true)
    setError(null)
    try {
      const r = await detectFakeMedicine({ name: file.name, size: file.size, type: file.type, file })
      setResult(r)
    } catch (e:any) {
      setError('Detection failed: ' + (e?.message ?? 'unknown'))
    }
    setProcessing(false)
  }

  const colorFor = (score: number) => {
    if (score > 0.75) return '#ef4444'
    if (score > 0.45) return '#f59e0b'
    return '#10b981'
  }

  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 4000 }}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)' }} onClick={() => onClose()}></div>
      <div style={{ width: 680, maxHeight: '90vh', overflowY: 'auto', background: 'white', borderRadius: 12, padding: 18, boxShadow: '0 12px 30px rgba(0,0,0,0.25)', zIndex: 4001 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>Verify Item — Fake Medicine Detector (Demo)</h3>
          <div style={{ color: '#6b7280' }}>Upload a pill or package photo — demo results are mocked locally.</div>
        </div>

        <div style={{ display: 'grid', gap: 10, gridTemplateColumns: '1fr 320px', marginTop: 12 }}>
          <div>
            <p style={{ margin: 0, color: '#374151' }}>Choose or take a photo using your camera:</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
              <input onChange={handleChoose} type="file" accept="image/*,.pdf" capture="environment" />
              <button onClick={doDetect} disabled={processing || !file} style={{ padding: '8px 12px', borderRadius: 8, border: 'none', background: '#111827', color: 'white' }}>{processing ? 'Analyzing...' : 'Run verification'}</button>
              <button onClick={() => { setFile(null); setPreview(null); setResult(null); setError(null) }} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb', background: 'white' }}>Reset</button>
            </div>

            <div style={{ marginTop: 12 }}>{error && <div style={{ color: '#ef4444' }}>{error}</div>}</div>

            <div style={{ marginTop: 8 }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>What we check (demo):</div>
              <ul style={{ margin: 0, paddingLeft: 18, color: '#6b7280' }}>
                <li>Visual match to known product images</li>
                <li>Imprint recognition and lookup</li>
                <li>OCR expiry detection</li>
                <li>Side effects + interactions lookup (if product match found)</li>
                <li>Provide recommended action and flag for review when needed</li>
              </ul>
            </div>
          </div>

          <div>
            <div style={{ borderRadius: 8, border: '1px dashed #e5e7eb', padding: 8, minHeight: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafafa' }}>
              {preview ? <img src={preview} alt="preview" style={{ maxWidth: '100%', maxHeight: 200, objectFit: 'contain', borderRadius: 6 }} /> : <div style={{ color: '#9ca3af' }}>No photo chosen</div>}
            </div>
          </div>
        </div>

        {result && (
          <div style={{ marginTop: 12, borderTop: '1px solid #f3f4f6', paddingTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 52, height: 52, borderRadius: 26, background: colorFor(result.isFakeScore), display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>{Math.round(result.isFakeScore*100)}%</div>
                <div>
                  <div style={{ fontWeight: 800 }}>{result.isFake === true ? 'Likely counterfeit' : (result.isFake === false ? 'Likely genuine' : 'Uncertain — needs review')}</div>
                  <div style={{ color: '#6b7280', fontSize: '.95rem' }}>{result.explanations?.reason ?? ''}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right', color: '#6b7280', fontSize: '.9rem' }}>
                Result ID: {result.resultId}
                <div style={{ marginTop: 6 }}>{result.reviewNeeded ? <strong style={{ color: '#f59e0b' }}>Flagged for review</strong> : <span style={{ color: '#10b981' }}>No review required</span>}</div>
              </div>
            </div>

            <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ background: '#fff', padding: 10, borderRadius: 8, border: '1px solid #eaeaea' }}>
                <div style={{ fontWeight: 700 }}>Detected details</div>
                <div style={{ marginTop: 8, color: '#374151' }}>
                  <div><strong>Product:</strong> {result.product?.name ?? 'Unknown'}</div>
                  <div><strong>Imprint:</strong> {result.imprint ?? '—'}</div>
                  <div><strong>Expiry:</strong> {result.expiryDetected ?? '—'} {result.expiryValid === false ? <span style={{ color: '#ef4444' }}> (expired)</span> : (result.expiryValid === true ? <span style={{ color: '#10b981' }}> (valid)</span> : null)}</div>
                </div>
              </div>

              <div style={{ background: '#fff', padding: 10, borderRadius: 8, border: '1px solid #eaeaea' }}>
                <div style={{ fontWeight: 700 }}>Health & interactions</div>
                <div style={{ marginTop: 8, color: '#374151' }}>
                  <div><strong>Side effects</strong></div>
                  {result.sideEffects && result.sideEffects.length > 0 ? (
                    <ul style={{ marginTop: 6 }}>
                      {result.sideEffects.map((s, i) => <li key={i}>{s.name} {s.likelihood ? `(${s.likelihood})` : ''}</li>)}
                    </ul>
                  ) : <div style={{ color: '#9ca3af' }}>No side effect data</div>}

                  <div style={{ marginTop: 6 }}><strong>Interactions</strong></div>
                  {result.drugInteractions && result.drugInteractions.length > 0 ? (
                    <ul style={{ marginTop: 6 }}>
                      {result.drugInteractions.map((d, i) => <li key={i}>{d.drugName} — <strong>{d.severity}</strong></li>)}
                    </ul>
                  ) : <div style={{ color: '#9ca3af' }}>No interactions found</div>}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ color: '#6b7280' }}>{result.recommendedAction}</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => { /* mock: open chat with pharmacist, or queue for review */ alert('Sent to pharmacist for review (demo).') }} style={{ padding: '8px 12px', borderRadius: 8, background: '#111827', color: 'white', border: 'none' }}>Send to pharmacist</button>
                <button onClick={() => onClose()} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb', background: 'white' }}>Close</button>
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button onClick={() => onClose()} style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid #e5e7eb', background: 'white' }}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default VerifyItem
