import React, { useState, useEffect } from 'react';
import Cart, { type CartItem } from '../components/Cart';
import DeliveryTracker, { type Order } from '../components/DeliveryTracker';
import PrescriptionManager, { type Prescription } from '../components/PrescriptionManager';
import CategoryList from '../components/epharmacy/CategoryList';
import FeaturedCarousel from '../components/epharmacy/FeaturedCarousel';
import FilterBar from '../components/epharmacy/FilterBar';
import ProductCard, { type Product } from '../components/epharmacy/ProductCard';
import PharmacistAssistant from '../components/epharmacy/PharmacistAssistant';
import OrderHistoryPanel from '../components/epharmacy/OrderHistoryPanel';
import HealthTips from '../components/epharmacy/HealthTips';
import UploadPrescription from '../components/epharmacy/UploadPrescription';
import PharmacyLocator from '../components/epharmacy/PharmacyLocator';
import VerifyItem from '../components/epharmacy/VerifyItem';
import InsuranceVerificationModal from '../components/epharmacy/InsuranceVerificationModal';
import { checkInsuranceCoverage, getUserInsuranceInfo } from '../services/insurance';
import type { InsuranceCoverage } from '../services/insurance';

const EPharmacyDashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);


  // Load data from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedOrders = localStorage.getItem('orders');
    const savedPrescriptions = localStorage.getItem('prescriptions');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedPrescriptions) setPrescriptions(JSON.parse(savedPrescriptions));
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('prescriptions', JSON.stringify(prescriptions));
  }, [prescriptions]);

  // Load product catalog from service
  const [products, setProducts] = useState<Product[]>([])
  useEffect(() => {
    import('../services/products').then(mod => {
      mod.getProducts(160).then(setProducts)
    })
  }, [])

  // Simulate stock checking
  useEffect(() => {
    const stocks: { [key: string]: { [pharmacy: string]: number } } = {};
    products.forEach(drug => {
      stocks[drug.id] = {};
      (drug.pharmacies ?? []).forEach(pharmacy => {
        const pharmacyName = pharmacy.split(' - ')[0];
        stocks[drug.id][pharmacyName] = Math.floor(Math.random() * 50) + 1; // Random stock between 1-50
      });
    });
  }, [products]);

  const addToCart = (drugId: string) => {
    const drug = products.find(d => d.id === drugId);
    if (!drug) return;

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === drugId);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === drugId ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { id: drugId, name: drug.name, price: drug.price, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (drugId: string) => {
    setCart(prevCart =>
      prevCart
        .map(item => item.id === drugId ? { ...item, quantity: item.quantity - 1 } : item)
        .filter(item => item.quantity > 0)
    );
  };

  const checkout = (deliveryAddress: string, estimatedDelivery: Date) => {
    if (cart.length === 0) return;

    const total = cart.reduce((sum, item) => sum + parseFloat(item.price.replace('₵', '')) * item.quantity, 0);
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      items: cart.map(item => ({ name: item.name, quantity: item.quantity })),
      total,
      status: 'Ordered',
      timestamp: new Date(),
      deliveryAddress,
      estimatedDelivery,
      progress: 0
    };
    setOrders(prevOrders => [...prevOrders, newOrder]);
    setCart([]);
  };

  const updateOrder = (orderId: string, updates: Partial<Order>) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, ...updates } : order
      )
    );
  };

  const addPrescription = (prescription: Omit<Prescription, 'id'>) => {
    const newPrescription: Prescription = {
      ...prescription,
      id: `PRE-${Date.now()}`
    };
    setPrescriptions(prev => [...prev, newPrescription]);
  };

  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showLocator, setShowLocator] = useState(false)
  const [showVerifyModal, setShowVerifyModal] = useState(false)
  const [showInsuranceModal, setShowInsuranceModal] = useState(false)
  const [selectedDrugForInsurance, setSelectedDrugForInsurance] = useState<Product | null>(null)

  const toggleReminder = (id: string) => {
    setPrescriptions(prev =>
      prev.map(p => p.id === id ? { ...p, reminderSet: !p.reminderSet } : p)
    );
  };

  // products loaded from service

  const filteredDrugs = products.filter(drug =>
    drug.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <style>
        {`
          @media (max-width: 768px) {
            .epharmacy-layout {
              grid-template-columns: 1fr !important;
            }
            .epharmacy-sidebar {
              display: none !important;
            }
          }
        `}
      </style>
      <div style={{ flex: 1, backgroundColor: '#f8f9fa', padding: '20px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>E-Pharmacy Dashboard</h1>

      {/* E-Pharmacy & Drug Delivery Section */}
      <div style={{
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        border: '1px solid #e0e0e0',
        marginBottom: '30px'
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#333', textAlign: 'center' }}>
          E-Pharmacy & Drug Delivery
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#28a745', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
            <p style={{ fontSize: '16px', color: '#555', margin: 0, textAlign: 'center' }}>Online ordering of prescribed and OTC drugs</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#28a745', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
            <p style={{ fontSize: '16px', color: '#555', margin: 0, textAlign: 'center' }}>Real-time stock checking from nearby pharmacies</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#28a745', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
            <p style={{ fontSize: '16px', color: '#555', margin: 0, textAlign: 'center' }}>Doorstep delivery with tracking</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#28a745', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
            <p style={{ fontSize: '16px', color: '#555', margin: 0, textAlign: 'center' }}>Refill reminders and prescription management</p>
          </div>
        </div>
      </div>

      {/* New layout: left sidebar, center content, right tools */}
      <div className="epharmacy-layout" style={{ display: 'grid', gridTemplateColumns: '180px 1fr 180px', gap: 18 }}>
        <aside className="epharmacy-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <CategoryList onSelect={(c)=>setSearchTerm(c)} />
          <div style={{ background: 'white', padding: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}>
            <h4 style={{ margin: 0 }}>Quick Actions</h4>
            <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button style={{ padding: '10px', borderRadius: 8, background: '#111827', color: '#fff', border: 'none' }}>Refill request</button>
              <button onClick={()=>setShowUploadModal(true)} style={{ padding: '10px', borderRadius: 8, background: '#fff', color: '#111827', border: '1px solid #e5e7eb' }}>Upload prescription</button>
              <button onClick={()=>setShowVerifyModal(true)} style={{ padding: '10px', borderRadius: 8, background: '#fff', color: '#111827', border: '1px solid #e5e7eb' }}>Verify / Scan item</button>
              <button onClick={()=>{
                if (products.length > 0) {
                  setSelectedDrugForInsurance(products[0]);
                  setShowInsuranceModal(true);
                }
              }} style={{ padding: '10px', borderRadius: 8, background: '#10b981', color: '#fff', border: 'none' }}>Check Insurance</button>
              <button onClick={()=>setShowLocator(p=>!p)} style={{ padding: '10px', borderRadius: 8, background: '#fff', color: '#111827', border: '1px solid #e5e7eb' }}>{showLocator ? 'Hide locator' : 'Pharmacy locator'}</button>
            </div>
          </div>
          {showLocator && (
            <div style={{ marginTop: 10 }}>
              <PharmacyLocator />
            </div>
          )}
          <HealthTips />
        </aside>

        <main>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <input
                type="text"
                placeholder="Search for medicines, symptoms or brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  fontSize: '15px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  outline: 'none'
                }}
              />
            </div>
            <div style={{ width: 320, marginLeft: 12 }}>
              <FeaturedCarousel />
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <FilterBar />
          </div>

          {/* Product list */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {filteredDrugs.map(d => (
              <div key={d.id} style={d.name.toLowerCase().includes('diabetes') ? { transform: 'scale(0.9) translateX(-50px)' } : {}}>
                <ProductCard product={d} onAdd={addToCart} />
              </div>
            ))}
          </div>

          {filteredDrugs.length === 0 && (
            <p style={{ textAlign: 'center', fontSize: '18px', color: '#666', marginTop: '30px' }}>
              No medicines found matching your search.
            </p>
          )}
        </main>

        <aside className="epharmacy-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <OrderHistoryPanel orders={orders} />
            <PharmacistAssistant />
            <DeliveryTracker orders={orders} onUpdateOrder={updateOrder} />
            <Cart items={cart} onAdd={addToCart} onRemove={removeFromCart} onCheckout={checkout} />
          </div>
        </aside>
      </div>

      {/* Drugs Grid */}
      {/* bottom duplicate grid removed — products are shown above using ProductCard */}

      {filteredDrugs.length === 0 && (
        <p style={{ textAlign: 'center', fontSize: '18px', color: '#666', marginTop: '50px' }}>
          No medicines found matching your search.
        </p>
      )}

      {/* Prescription Manager Component */}
      <PrescriptionManager
        prescriptions={prescriptions}
        onAddPrescription={addPrescription}
        onToggleReminder={toggleReminder}
      />
      <UploadPrescription open={showUploadModal} onClose={()=>setShowUploadModal(false)} onUpload={(p)=>{ addPrescription(p); }} />
      <VerifyItem open={showVerifyModal} onClose={()=>setShowVerifyModal(false)} />
      <InsuranceVerificationModal
        open={showInsuranceModal}
        onClose={() => {
          setShowInsuranceModal(false);
          setSelectedDrugForInsurance(null);
        }}
        drugId={selectedDrugForInsurance?.id || ''}
        drugName={selectedDrugForInsurance?.name || ''}
        drugPrice={selectedDrugForInsurance?.price || ''}
      />
      </div>
    </div>
  );
};

export default EPharmacyDashboard;
