import React from 'react'

const FilterBar: React.FC<{onSort?: (s:string)=>void}> = ({onSort}) => {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
      <div style={{ flex: 1, display: 'flex', gap: 8 }}>
        <input placeholder="Search medicines, brands or symptoms" style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb', flex: 1 }} />
        <select onChange={(e)=>onSort?.(e.target.value)} style={{ padding: '10px', borderRadius: 8, border: '1px solid #e5e7eb' }}>
          <option value="relevance">Sort: Relevance</option>
          <option value="price_low">Price: Low → High</option>
          <option value="price_high">Price: High → Low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb' }}>Filters</button>
        <button style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb' }}>Insurance</button>
      </div>
    </div>
  )
}

export default FilterBar
