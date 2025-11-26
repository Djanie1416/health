import React from 'react'
import type { TwinSummary } from '../../services/digitalTwin'

type Props = { summary: TwinSummary }

const TwinSummaryCard: React.FC<Props> = ({ summary }) => {
  const sparkPoints = (value:number, count = 8) => {
    // create tiny smoothed series around value for demo sparkline
    const points = Array.from({length: count}, (_, i) => {
      const jitter = (Math.sin(i + value * 10) * 0.06 + (Math.random()-0.5) * 0.02)
      const v = Math.max(0, Math.min(1, value + jitter))
      return v
    })
    return points
  }

  const pathFrom = (arr:number[], w=120, h=30) => {
    const max = 1
    const step = w / Math.max(1, arr.length-1)
    const pts = arr.map((v,i) => `${i*step},${h - (v/max)*h}`)
    return `M${pts.join(' L')}`
  }

  return (
    <div style={{ background: 'white', padding: 14, borderRadius: 12, border: '1px solid #eef2f7', boxShadow: '0 8px 30px rgba(15,23,42,0.04)' }}>
      <h4 style={{ marginTop: 0, fontSize: 18, fontWeight: 800, color: '#0b1220' }}>Digital Twin Summary</h4>

      {/* KPI overview */}
      <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
        {Object.entries(summary.scores).map(([k,v])=> (
          <div key={k} style={{ flex: 1, background: '#fff', padding: 10, borderRadius: 8, border: '1px solid #f3f6fb', display: 'flex', gap: 8, alignItems: 'stretch', flexDirection: 'column' }}>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>{k.replace(/([A-Z])/g, ' $1')}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minHeight: 46 }}>
              <div style={{ fontWeight: 800, fontSize: 18, minWidth: 46 }}>{Math.round(v*100)}%</div>
              <div style={{ width: 140, height: 34, display: 'flex', alignItems: 'center' }}>
                <svg width="140" height="34" viewBox="0 0 140 34" preserveAspectRatio="none">
                  <path d={pathFrom(sparkPoints(v, 8), 140, 34)} fill="none" stroke={v>0.7 ? '#ef4444' : v>0.45 ? '#f59e0b' : '#10b981'} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" opacity={0.95} />
                </svg>
              </div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
                <div style={{ background: '#f3f4f6', height: 8, borderRadius: 8, overflow: 'hidden' }}>
                  <div style={{ width: `${v*100}%`, background: v>0.7 ? '#ef4444' : v>0.45 ? '#f59e0b' : '#10b981', height: '100%' }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
        <div>
          <div style={{ fontWeight: 700 }}>Last updated</div>
          <div style={{ color: '#6b7280' }}>{new Date(summary.lastSeen).toLocaleString()}</div>

          <div style={{ marginTop: 10, fontWeight: 700 }}>Latest events</div>
            <ul style={{ paddingLeft: 18, marginTop: 6 }}>
            {summary.recent.slice(0,5).map(e => (
              <li key={e.id} style={{ marginBottom: 6 }}>
                <div style={{ fontWeight: 700 }}>{new Date(e.timestamp).toLocaleDateString()}</div>
                <div style={{ color: '#6b7280' }}>{e.symptoms?.join(', ') ?? '—'}</div>
              </li>
            ))}
            {summary.recent.length === 0 && <li style={{ color: '#9ca3af' }}>No check‑ins yet</li>}
          </ul>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Risk scores</div>
          <div style={{ marginTop: 8, display: 'grid', gap: 12 }}>
            {Object.entries(summary.scores).map(([k,v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div style={{ textTransform: 'capitalize', color: '#0f172a', fontWeight: 700 }}>{k.replace(/([A-Z])/g, ' $1')}</div>
                <div style={{ flex: 1, maxWidth: 520 }}>
                  <div style={{ background: '#f3f4f6', height: 12, borderRadius: 8, overflow: 'hidden' }}>
                    <div style={{ width: `${v*100}%`, background: v>0.7 ? '#ef4444' : v>0.45 ? '#f59e0b' : '#10b981', height: '100%' }} />
                  </div>
                </div>
                <div style={{ width: 56, textAlign: 'right', fontWeight: 800 }}>{Math.round(v*100)}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TwinSummaryCard
