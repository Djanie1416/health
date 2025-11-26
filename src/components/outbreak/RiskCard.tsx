import React from 'react'

interface Props {
  name: string
  risk: number // 0..1
  topFeatures: Array<[string, number]>
}

const RiskCard: React.FC<Props> = ({ name, risk, topFeatures }) => {
  const percent = Math.round(risk * 100)
  const color = risk > 0.75 ? '#ef4444' : risk > 0.5 ? '#f59e0b' : '#10b981'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginBottom: '.6rem' }}>
      <div style={{ width: 56, height: 56, borderRadius: 12, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>{percent}%</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700 }}>{name}</div>
        <div style={{ fontSize: '.78rem', color: '#6b7280' }}>
          {topFeatures.map((f, i) => <span key={i} style={{ marginRight: 8 }}>{f[0]} ({Math.round(f[1]*100)}%)</span>)}
        </div>
      </div>
    </div>
  )
}

export default RiskCard
