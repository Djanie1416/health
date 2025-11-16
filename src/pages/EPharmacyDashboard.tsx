import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Cart, { type CartItem } from '../components/Cart';
import DeliveryTracker, { type Order } from '../components/DeliveryTracker';
import PrescriptionManager, { type Prescription } from '../components/PrescriptionManager';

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

  // Simulate stock checking
  useEffect(() => {
    const stocks: { [key: string]: { [pharmacy: string]: number } } = {};
    drugs.forEach(drug => {
      stocks[drug.id] = {};
      drug.pharmacies.forEach(pharmacy => {
        const pharmacyName = pharmacy.split(' - ')[0];
        stocks[drug.id][pharmacyName] = Math.floor(Math.random() * 50) + 1; // Random stock between 1-50
      });
    });
    // Note: drugStocks state removed, but keeping the logic for potential future use
  }, []);

  const addToCart = (drugId: string) => {
    const drug = drugs.find(d => d.id === drugId);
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

  const toggleReminder = (id: string) => {
    setPrescriptions(prev =>
      prev.map(p => p.id === id ? { ...p, reminderSet: !p.reminderSet } : p)
    );
  };

  const drugs = [
    {
      id: '1',
      name: 'Paracetamol 500mg',
      price: '₵15.00',
      pharmacies: ['PharmaPlus - ₵15.00', 'MediCare - ₵16.50', 'HealthHub - ₵14.80'],
      substitutes: ['Ibuprofen 400mg', 'Aspirin 300mg']
    },
    {
      id: '2',
      name: 'Amoxicillin 500mg',
      price: '₵25.00',
      pharmacies: ['PharmaPlus - ₵25.00', 'MediCare - ₵26.00', 'HealthHub - ₵24.50'],
      substitutes: ['Cephalexin 500mg', 'Azithromycin 500mg']
    },
    {
      id: '3',
      name: 'Omeprazole 20mg',
      price: '₵18.00',
      pharmacies: ['PharmaPlus - ₵18.00', 'MediCare - ₵19.00', 'HealthHub - ₵17.50'],
      substitutes: ['Pantoprazole 20mg', 'Lansoprazole 15mg']
    },
    {
      id: '4',
      name: 'Metformin 500mg',
      price: '₵12.00',
      pharmacies: ['PharmaPlus - ₵12.00', 'MediCare - ₵13.00', 'HealthHub - ₵11.80'],
      substitutes: ['Glipizide 5mg', 'Sitagliptin 50mg']
    },
    {
      id: '5',
      name: 'Amlodipine 5mg',
      price: '₵20.00',
      pharmacies: ['PharmaPlus - ₵20.00', 'MediCare - ₵21.00', 'HealthHub - ₵19.50'],
      substitutes: ['Lisinopril 10mg', 'Losartan 50mg']
    },
    {
      id: '6',
      name: 'Simvastatin 20mg',
      price: '₵22.00',
      pharmacies: ['PharmaPlus - ₵22.00', 'MediCare - ₵23.00', 'HealthHub - ₵21.50'],
      substitutes: ['Atorvastatin 10mg', 'Pravastatin 20mg']
    }
  ];

  const filteredDrugs = drugs.filter(drug =>
    drug.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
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
            <p style={{ fontSize: '16px', color: '#555', margin: 0 }}>Online ordering of prescribed and OTC drugs</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#28a745', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
            <p style={{ fontSize: '16px', color: '#555', margin: 0 }}>Real-time stock checking from nearby pharmacies</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#28a745', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
            <p style={{ fontSize: '16px', color: '#555', margin: 0 }}>Doorstep delivery with tracking</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#28a745', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
            <p style={{ fontSize: '16px', color: '#555', margin: 0 }}>Refill reminders and prescription management</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div style={{ marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="Search for medicines..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            outline: 'none',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        />
      </div>

      {/* Drugs Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
        {filteredDrugs.map((drug) => (
          <div key={drug.id} style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            border: '1px solid #e0e0e0'
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>{drug.name}</h3>
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#28a745', marginBottom: '15px' }}>Price: {drug.price}</p>

            <div style={{ marginBottom: '15px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', color: '#555' }}>Available at:</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {drug.pharmacies.map((pharmacy, index) => (
                  <li key={index} style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>
                    • {pharmacy}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', color: '#555' }}>Substitutes:</h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {drug.substitutes.map((substitute, index) => (
                  <li key={index} style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>
                    • {substitute}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => addToCart(drug.id)}
              style={{
                backgroundColor: '#007bff',
                color: '#fff',
                padding: '12px 20px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: 'bold',
                cursor: 'pointer',
                width: '100%',
                fontSize: '16px'
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredDrugs.length === 0 && (
        <p style={{ textAlign: 'center', fontSize: '18px', color: '#666', marginTop: '50px' }}>
          No medicines found matching your search.
        </p>
      )}

      {/* Cart Component */}
      <Cart items={cart} onAdd={addToCart} onRemove={removeFromCart} onCheckout={checkout} />

      {/* Delivery Tracker Component */}
      <DeliveryTracker orders={orders} onUpdateOrder={updateOrder} />

      {/* Prescription Manager Component */}
      <PrescriptionManager
        prescriptions={prescriptions}
        onAddPrescription={addPrescription}
        onToggleReminder={toggleReminder}
      />
      </div>
    </div>
  );
};

export default EPharmacyDashboard;
