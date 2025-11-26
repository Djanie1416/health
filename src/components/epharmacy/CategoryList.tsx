import React from 'react'

const categories = ['Pain Relief', 'Antibiotics', 'GI & Heartburn', 'Diabetes', 'Blood Pressure', 'Vitamins', 'Kids']

const CategoryList: React.FC<{ onSelect?: (c: string) => void }> = ({ onSelect }) => {
  return (
    <div style={{ background: 'white', padding: 14, borderRadius: 8, border: '1px solid #e5e7eb' }}>
      <h4 style={{ margin: 0, marginBottom: 8 }}>Categories</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
        {categories.map(c => (
          <button key={c} onClick={() => onSelect?.(c)} style={{ textAlign: 'left', padding: '8px 10px', borderRadius: 6, border: 'none', background: '#f8fafc', cursor: 'pointer' }}>{c}</button>
        ))}
      </div>
    </div>
  )
}

export default CategoryList
