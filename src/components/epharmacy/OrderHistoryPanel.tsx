import React from 'react'

const OrderHistoryPanel: React.FC<{ orders: any[] }> = ({ orders }) => {
  return (
    <div style={{ background: 'white', padding: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}>
      <h4 style={{ margin: 0, marginBottom: 8 }}>Recent Orders</h4>
      <div style={{ maxHeight: 180, overflow: 'auto', marginTop: 8 }}>
        {orders.length === 0 ? <div style={{ color: '#9ca3af' }}>No orders yet</div> : orders.map(o => (
          <div key={o.id} style={{ padding: 8, borderRadius: 6, background: '#f8fafc', marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ fontWeight: 700 }}>{o.id}</div>
              <div style={{ color: '#6b7280' }}>{o.status}</div>
            </div>
            <div style={{ fontSize: '.85rem', color: '#6b7280', marginTop: 6 }}>{o.items?.map((it:any)=>`${it.name} x${it.quantity}`).join(', ')}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrderHistoryPanel
