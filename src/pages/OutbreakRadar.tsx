import React from 'react'
import RadarMap from '../components/outbreak/RadarMap'
import RiskCard from '../components/outbreak/RiskCard'
import AlertsPanel from '../components/outbreak/AlertsPanel'

const OutbreakRadar: React.FC = () => {
  return (
    <div style={{ padding: '1.25rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
      <div style={{ background: 'white', padding: '1rem', borderRadius: 8 }}>
        <h2 style={{ margin: 0, marginBottom: '.75rem' }}>Predictive Disease & Outbreak Radar</h2>
        <p style={{ marginTop: 0, color: '#6b7280' }}>Heatmap and short-term forecasts for malaria, cholera, flu and climate-related risks.</p>
        <RadarMap />
      </div>

      <aside style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
        <div style={{ background: 'white', padding: '1rem', borderRadius: 8 }}>
          <h3 style={{ marginTop: 0 }}>Top Risk Tiles</h3>
          <RiskCard name={'Region A — Malaria'} risk={0.85} topFeatures={[['precipitation_7d', 0.27], ['search_queries', 0.19]]} />
          <RiskCard name={'Region B — Cholera'} risk={0.72} topFeatures={[['precipitation_7d', 0.31], ['hospital_reports', 0.25]]} />
          <RiskCard name={'Region C — Flu'} risk={0.41} topFeatures={[['ILI_rate', 0.33], ['search_queries', 0.11]]} />
        </div>

        <div style={{ background: 'white', padding: '1rem', borderRadius: 8 }}>
          <h3 style={{ marginTop: 0 }}>Alerts</h3>
          <AlertsPanel />
        </div>
      </aside>
    </div>
  )
}

export default OutbreakRadar
