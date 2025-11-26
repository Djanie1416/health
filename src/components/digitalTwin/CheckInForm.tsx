import React, { useState } from 'react'
import type { CheckinEvent } from '../../services/digitalTwin'

type Props = { onSave: (e: CheckinEvent) => void }

const CheckInForm: React.FC<Props> = ({ onSave }) => {
  const [symptomsText, setSymptomsText] = useState('')
  const [mood, setMood] = useState(6)
  const [sleep, setSleep] = useState<number|''>(7)
  const [weight, setWeight] = useState<number|''>('')
  const [hr, setHr] = useState<number|''>('')
  const [stress, setStress] = useState(3)
  const [diet, setDiet] = useState('')

  const submit = () => {
    const ev: Omit<CheckinEvent,'id'|'timestamp'> = {
      symptoms: symptomsText ? symptomsText.split(',').map(s=> s.trim()).filter(Boolean) : [],
      mood,
      sleepHours: typeof sleep === 'number' ? sleep : undefined,
      weightKg: typeof weight === 'number' ? weight : undefined,
      heartRate: typeof hr === 'number' ? hr : undefined,
      stress,
      dietSummary: diet || undefined
    }
    onSave(ev as CheckinEvent)
    // reset a few fields
    setSymptomsText('')
    setDiet('')
  }

  return (
    <div style={{ background: 'white', padding: 14, borderRadius: 12, border: '1px solid #eef2f7', boxShadow: '0 6px 20px rgba(15,23,42,0.04)' }}>
      <h4 style={{ marginTop: 0, fontSize: 18, fontWeight: 800, color: '#0b1220' }}>Daily Check‑in</h4>
      <div style={{ display: 'grid', gap: 12 }}>
        <label style={{ fontSize: '.95rem', color: '#334155' }}>Symptoms (comma separated)</label>
        <input value={symptomsText} onChange={e=>setSymptomsText(e.target.value)} placeholder="e.g., headache, nausea" style={{ padding: 10, borderRadius: 10, border: '1px solid #e6eef6', outline: 'none', fontSize: 14 }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <label style={{ fontSize: '.95rem', color: '#334155' }}>Mood (0 sad — 10 great)</label>
          <label style={{ fontSize: '.95rem', color: '#334155' }}>Stress (0 low — 10 high)</label>
          <input type="range" min={0} max={10} value={mood} onChange={(e)=>setMood(parseInt(e.target.value))} />
          <input type="range" min={0} max={10} value={stress} onChange={(e)=>setStress(parseInt(e.target.value))} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <input type="number" value={sleep as any} onChange={e=>setSleep(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Sleep hours" style={{ padding: 10, borderRadius: 10, border: '1px solid #e6eef6' }} />
          <input type="number" value={weight as any} onChange={e=>setWeight(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Weight kg" style={{ padding: 10, borderRadius: 10, border: '1px solid #e6eef6' }} />
          <input type="number" value={hr as any} onChange={e=>setHr(e.target.value === '' ? '' : Number(e.target.value))} placeholder="Resting heart rate" style={{ padding: 10, borderRadius: 10, border: '1px solid #e6eef6' }} />
          <input value={diet} onChange={e=>setDiet(e.target.value)} placeholder="Diet notes (e.g., low protein)" style={{ padding: 10, borderRadius: 10, border: '1px solid #e6eef6' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>Tip: Quick check‑ins improve prediction quality</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => { setSymptomsText(''); setDiet(''); setMood(6); setSleep(7); setWeight(''); setHr(''); setStress(3) }} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e6eef6', background: 'white' }}>Reset</button>
            <button onClick={submit} style={{ padding: '10px 14px', borderRadius: 10, background: '#0f172a', color: 'white', border: 'none', fontWeight: 700 }}>Save check‑in</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckInForm
