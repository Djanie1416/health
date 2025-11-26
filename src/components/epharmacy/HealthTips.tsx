import React from 'react'

const tips = [
  'Always follow the prescribed dosage. Do not stop antibiotics early.',
  'Store medicines in a cool dry place away from children.',
  'Use a pill tray or set reminders to avoid missed doses.',
  'Contact a pharmacist if you notice unusual side effects.'
]

const HealthTips: React.FC = () => (
  <div style={{ background: 'white', padding: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}>
    <h4 style={{ margin: 0, marginBottom: 8 }}>Health Tips</h4>
    <ul style={{ marginTop: 8 }}>
      {tips.map((t, i) => <li key={i} style={{ color: '#374151', marginBottom: 6 }}>{t}</li>)}
    </ul>
  </div>
)

export default HealthTips
