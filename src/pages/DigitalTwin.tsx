import React, { useEffect, useState } from 'react'
import CheckInForm from '../components/digitalTwin/CheckInForm'
import TwinSummary from '../components/digitalTwin/TwinSummary'
import { loadEvents, saveEvent, computeSummary } from '../services/digitalTwin'

const DigitalTwinPage: React.FC = () => {
  const [summary, setSummary] = useState(() => computeSummary())
  const [events, setEvents] = useState(() => loadEvents())

  useEffect(() => {
    setSummary(computeSummary())
    setEvents(loadEvents())
  }, [])

  const handleSave = (ev: any) => {
    const saved = saveEvent(ev)
    setEvents(prev => [saved, ...prev].slice(0, 200))
    setSummary(computeSummary())
  }

  return (
    <div style={{ padding: '28px 20px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ background: 'linear-gradient(90deg,#ffffff, #f8fafc)', padding: '18px', borderRadius: 12, border: '1px solid #e6eef6', boxShadow: '0 8px 30px rgba(2,6,23,0.04)' }}>
            <h1 style={{ fontSize: 30, fontWeight: 900, margin: 0, color: '#0f172a', letterSpacing: '-0.2px' }}>Digital Twin — Your daily health snapshot</h1>
            <div style={{ marginTop: 10, color: '#475569' }}>Check in quickly to keep your digital twin up to date. We'll surface risks, trends and recommended next steps.</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => window.scrollTo({ top: 140, behavior: 'smooth' })} style={{ background: 'linear-gradient(180deg,#0f766e,#065f46)', color: 'white', borderRadius: 8, padding: '10px 14px', border: 'none', fontWeight: 700, boxShadow: '0 8px 24px rgba(15, 118, 110, 0.12)' }}>Quick check‑in</button>
          <button onClick={() => alert('Export demo data (not implemented)')} style={{ background: '#f1f5f9', color: '#0f172a', borderRadius: 8, padding: '10px 12px', border: '1px solid #e6eef6', fontWeight: 700 }}>Export</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 20, marginTop: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <CheckInForm onSave={(e)=> handleSave(e)} />
          <div style={{ background: 'white', padding: 14, borderRadius: 10, border: '1px solid #eef2f7' }}>
            <h4 style={{ marginTop: 0 }}>History</h4>
            {events.length === 0 ? <div style={{ color: '#9ca3af' }}>No check-ins yet — start today</div> : (
              <ul style={{ paddingLeft: 18 }}>
                {events.slice(0,8).map(ev => (
                  <li key={ev.id} style={{ marginBottom: 6 }}>
                    <div style={{ fontWeight: 700 }}>{new Date(ev.timestamp).toLocaleString()}</div>
                    <div style={{ color: '#6b7280' }}>{ev.symptoms?.join(', ') ?? '—'}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <TwinSummary summary={summary} />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={() => alert('Create a tailored health plan (demo)')} style={{ padding: '10px 14px', borderRadius: 10, background: '#0f766e', color: 'white', border: 'none', fontWeight: 700 }}>Create plan</button>
          </div>

          <div style={{ background: 'white', padding: 14, borderRadius: 10, border: '1px solid #eef2f7' }}>
            <h4 style={{ marginTop: 0 }}>Advice & next steps</h4>
            <p style={{ margin: 0, color: '#475569' }}>This demo uses simple heuristics only. In production we would replace these with trained temporal models and clinician-reviewed guidelines. When risk is high the app will recommend lab checks or clinician follow-up.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DigitalTwinPage
