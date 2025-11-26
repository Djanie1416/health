import React from 'react'

const FeaturedCarousel: React.FC = () => {
  const items = [
    { title: 'Seasonal Flu Boosters', subtitle: '10% discount for seniors', color: '#fde68a' },
    { title: 'Top-selling Pain Relief', subtitle: 'Fast shipping', color: '#fda4af' },
    { title: 'Diabetes Care Kits', subtitle: 'Free consultation', color: '#bfdbfe' }
  ]

  return (
    <div style={{ height: 140, borderRadius: 10, display: 'flex', gap: 10 }}>
      {items.map((i, idx) => (
        <div key={idx} style={{ flex: 1, borderRadius: 10, padding: 14, background: i.color, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: 18 }}>{i.title}</div>
          <div style={{ color: '#374151', marginTop: 6 }}>{i.subtitle}</div>
        </div>
      ))}
    </div>
  )
}

export default FeaturedCarousel
