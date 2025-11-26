import React, { useState } from 'react'

const PharmacistAssistant: React.FC = () => {
  const [query, setQuery] = useState('')
  const [history, setHistory] = useState<string[]>([])

  const send = () => {
    if (!query.trim()) return
    setHistory(prev => [...prev, `You: ${query}`, 'Pharmacist: Thanks — please consult the medication guide and check for interactions.'])
    setQuery('')
  }

  return (
    <div style={{ background: 'white', padding: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}>
      <h4 style={{ margin: 0, marginBottom: 8 }}>Pharmacist Assistant</h4>
      <div style={{ fontSize: '.9rem', color: '#6b7280', marginBottom: 8 }}>Ask about interactions, side effects and dosing.</div>
      <div style={{ maxHeight: 140, overflow: 'auto', padding: 8, background: '#f8fafc', borderRadius: 6, marginBottom: 8 }}>
        {history.length === 0 ? <div style={{ color: '#9ca3af' }}>No messages yet — ask a question</div> : history.map((m, i) => <div key={i} style={{ marginBottom: 6 }}>{m}</div>)}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ask the pharmacist..." style={{ flex:1, padding: '8px', borderRadius: 6, border: '1px solid #e5e7eb' }} />
        <button onClick={send} style={{ padding: '8px 10px', borderRadius: 6, background: '#111827', color: 'white', border: 'none' }}>Send</button>
      </div>
    </div>
  )
}

export default PharmacistAssistant
