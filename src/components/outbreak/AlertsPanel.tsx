import React, { useState } from 'react'

const AlertsPanel: React.FC = () => {
  const [geo, setGeo] = useState('h3:89283082923')
  const [disease, setDisease] = useState('malaria')
  const [threshold, setThreshold] = useState(0.7)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = () => {
    // For prototype, we only simulate subscribing
    setSubscribed(true)
    setTimeout(() => setSubscribed(false), 2000)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
      <div style={{ fontSize: '.9rem', color: '#6b7280' }}>Subscribe for alerts in a tile</div>
      <input value={geo} onChange={(e) => setGeo(e.target.value)} style={{ padding: '.5rem', borderRadius: 6, border: '1px solid #e5e7eb' }} />
      <select value={disease} onChange={(e) => setDisease(e.target.value)} style={{ padding: '.5rem', borderRadius: 6, border: '1px solid #e5e7eb' }}>
        <option value="malaria">Malaria</option>
        <option value="cholera">Cholera</option>
        <option value="flu">Flu</option>
        <option value="climate">Climate-related</option>
      </select>
      <label style={{ fontSize: '.85rem' }}>Threshold: {Math.round(threshold*100)}%</label>
      <input type="range" min={0} max={1} step={0.01} value={threshold} onChange={(e) => setThreshold(parseFloat(e.target.value))} />
      <button onClick={handleSubscribe} style={{ padding: '.6rem', background: '#111827', color: 'white', borderRadius: 6, border: 'none', cursor: 'pointer' }}>{subscribed ? 'Subscribed!' : 'Subscribe'}</button>
    </div>
  )
}

export default AlertsPanel
