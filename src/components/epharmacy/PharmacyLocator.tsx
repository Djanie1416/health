import React, { useState, useEffect } from 'react'
import type { Product } from './ProductCard'

type Place = { id: string, name: string, lat: number, lon: number, address: string }

const MOCK_PLACES: Place[] = [
  { id: 'p1', name: 'CityCare Pharmacy', lat: 5.6037, lon: -0.1870, address: '123 High St, Region A' },
  { id: 'p2', name: 'GoodHealth Pharmacy', lat: 5.6070, lon: -0.1900, address: '41 Market Rd, Region A' },
  { id: 'p3', name: 'Neighbourhood Pharmacy', lat: 5.5999, lon: -0.1805, address: '2 River Lane, Region A' },
  { id: 'p4', name: 'Sunrise Pharmacy', lat: 5.6120, lon: -0.2000, address: '8 Corner St, Region B' }
]

function distanceKm(lat1:number,lon1:number,lat2:number,lon2:number) {
  const toRad = (v:number)=>v*Math.PI/180
  const R=6371
  const dLat = toRad(lat2-lat1)
  const dLon = toRad(lon2-lon1)
  const a = Math.sin(dLat/2)*Math.sin(dLat/2) + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)*Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R*c
}

const PharmacyLocator: React.FC = () => {
  const [location, setLocation] = useState<{lat:number,lon:number} | null>(null)
  const [nearby, setNearby] = useState<Place[] | null>(null)
  const [error, setError] = useState<string| null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [stocks, setStocks] = useState<{ [key: string]: { [pharmacy: string]: number } }>({})

  // Load products and simulate stock
  useEffect(() => {
    import('../../services/products').then(mod => {
      mod.getProducts(160).then(setProducts)
    })
  }, [])

  useEffect(() => {
    if (products.length > 0) {
      const newStocks: { [key: string]: { [pharmacy: string]: number } } = {};
      products.forEach(drug => {
        newStocks[drug.id] = {};
        (drug.pharmacies ?? []).forEach((pharmacy: string) => {
          const pharmacyName = pharmacy.split(' - ')[0];
          newStocks[drug.id][pharmacyName] = Math.floor(Math.random() * 50) + 1; // Random stock between 1-50
        });
      });
      setStocks(newStocks);
    }
  }, [products])

  const findNearby = () => {
    setError(null)
    if (!navigator.geolocation) {
      setError('Geolocation not supported by this browser')
      return
    }
    navigator.geolocation.getCurrentPosition((pos)=>{
      const lat = pos.coords.latitude
      const lon = pos.coords.longitude
      setLocation({ lat, lon })
      // Rank mock places by distance
      const sorted = MOCK_PLACES.map(p => ({ ...p, d: distanceKm(lat, lon, p.lat, p.lon) })).sort((a,b)=>a.d-b.d)
      setNearby(sorted.map(s => ({ id: s.id, name: s.name, lat: s.lat, lon: s.lon, address: s.address })))
    }, (err)=>{
      setError(err.message || 'Unable to read location')
    }, { timeout: 8000 })
  }

  return (
    <div style={{ background: 'white', padding: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}>
      <h4 style={{ marginTop: 0 }}>Pharmacy Locator</h4>
      <p style={{ margin: 0, color: '#555' }}>Find nearby pharmacies and open directions in your maps app.</p>
      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <button onClick={findNearby} style={{ padding: 8, borderRadius: 8, border: 'none', background: '#ef4444', color: 'white' }}>Find nearby</button>
        <button onClick={()=>{ setLocation(null); setNearby(null); setError(null) }} style={{ padding: 8, borderRadius: 8, border: '1px solid #e5e7eb', background: 'white' }}>Reset</button>
      </div>

      {error && <div style={{ color: '#ef4444', marginTop: 8 }}>{error}</div>}

      {location && nearby && (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: '.9rem', color: '#6b7280' }}>Your location: {location.lat.toFixed(4)}, {location.lon.toFixed(4)}</div>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 8 }}>
            {nearby.map(p => {
              const availableDrugs = products.filter(drug => stocks[drug.id] && stocks[drug.id][p.name] > 0);
              return (
                <li key={p.id} style={{ border: '1px solid #eee', padding: 8, borderRadius: 8, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ color: '#6b7280', fontSize: '.9rem' }}>{p.address}</div>
                    {availableDrugs.length > 0 && (
                      <div style={{ marginTop: 4, fontSize: '.8rem', color: '#10b981' }}>
                        Available drugs: {availableDrugs.map(d => d.name).join(', ')}
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '.9rem', color: '#6b7280' }}>{distanceKm(location.lat, location.lon, p.lat, p.lon).toFixed(1)} km</div>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lon}`} target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: 6, padding: '6px 10px', borderRadius: 8, background: '#111827', color: '#fff', textDecoration: 'none' }}>Open in maps</a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  )
}

export default PharmacyLocator
