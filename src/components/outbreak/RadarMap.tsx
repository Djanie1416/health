import React from 'react'

// Simple placeholder heatmap grid for prototype
const generateTiles = () => {
  const tiles = [] as { id: string; score: number }[]
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 10; c++) {
      const score = Math.round(Math.max(0, Math.min(100, 100 * Math.abs(Math.sin((r * 10 + c) / 6)))))
      tiles.push({ id: `${r}-${c}`, score })
    }
  }
  return tiles
}

const RadarMap: React.FC = () => {
  const tiles = generateTiles()

  return (
    <div style={{ marginTop: '1rem' }}>
      <div style={{ height: 420, background: '#f8fafc', borderRadius: 8, display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 2, padding: 6 }}>
        {tiles.map((t) => (
          <div key={t.id} title={`score: ${t.score}`} style={{ height: '100%', borderRadius: 4, background: `linear-gradient(180deg, rgba(255,255,255,0.6), rgba(${255 - t.score}, ${200 - Math.round(t.score*0.5)}, ${50}, 0.9))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#111', fontWeight: 700 }}>
            <div style={{ fontSize: '0.7rem' }}>{t.score}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, color: '#6b7280', fontSize: '.86rem' }}>
        <div>Showing: 7-day horizon (probability-of-exceedance)</div>
        <div>Model: pdor-flu-v1 • Updated: 2025-11-26</div>
      </div>
    </div>
  )
}

export default RadarMap
