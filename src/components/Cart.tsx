import React, { useState, useEffect } from 'react';
import { checkInsuranceCoverage, calculateDeductedAmount, getUserInsuranceInfo } from '../services/insurance';
import type { InsuranceCoverage } from '../services/insurance';

export interface CartItem {
  id: string;
  name: string;
  price: string;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onCheckout: (deliveryAddress: string, estimatedDelivery: Date) => void;
}

const Cart: React.FC<CartProps> = ({ items, onAdd, onRemove, onCheckout }) => {
  const [showDeliveryForm, setShowDeliveryForm] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [coverages, setCoverages] = useState<{ [drugId: string]: InsuranceCoverage }>({});
  const [userInsurance, setUserInsurance] = useState<{ hasInsurance: boolean; currentOutOfPocket: number }>({ hasInsurance: false, currentOutOfPocket: 0 });

  useEffect(() => {
    const fetchUserInsurance = async () => {
      try {
        const insuranceInfo = await getUserInsuranceInfo();
        setUserInsurance({ hasInsurance: insuranceInfo.hasInsurance, currentOutOfPocket: insuranceInfo.currentOutOfPocket });
      } catch (error) {
        console.error('Failed to fetch user insurance:', error);
      }
    };

    const fetchCoverages = async () => {
      const newCoverages: { [drugId: string]: InsuranceCoverage } = {};
      for (const item of items) {
        if (!coverages[item.id]) {
          try {
            const result = await checkInsuranceCoverage(item.id);
            newCoverages[item.id] = result.coverage;
          } catch (error) {
            console.error(`Failed to fetch coverage for ${item.id}:`, error);
          }
        }
      }
      if (Object.keys(newCoverages).length > 0) {
        setCoverages(prev => ({ ...prev, ...newCoverages }));
      }
    };

    fetchUserInsurance();
    fetchCoverages();
  }, [items]);

  const calculateTotalWithInsurance = () => {
    if (!userInsurance.hasInsurance) {
      return items.reduce((sum, item) => sum + parseFloat(item.price.replace('₵', '')) * item.quantity, 0);
    }

    let total = 0;
    for (const item of items) {
      const price = parseFloat(item.price.replace('₵', ''));
      const coverage = coverages[item.id];
      if (coverage) {
        const deduction = calculateDeductedAmount(price, coverage, userInsurance.currentOutOfPocket);
        total += deduction.finalAmount * item.quantity;
      } else {
        total += price * item.quantity;
      }
    }
    return total;
  };

  const total = calculateTotalWithInsurance();

  const handleCheckoutClick = () => {
    if (items.length === 0) return;
    setShowDeliveryForm(true);
  };

  const handleConfirmCheckout = () => {
    if (!deliveryAddress.trim()) {
      alert('Please enter a delivery address.');
      return;
    }
    if (!deliveryTime) {
      alert('Please select a delivery time.');
      return;
    }

    const estimatedDelivery = new Date();
    const [hours, minutes] = deliveryTime.split(':');
    estimatedDelivery.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    // Add some buffer time for preparation
    estimatedDelivery.setMinutes(estimatedDelivery.getMinutes() + 30);

    onCheckout(deliveryAddress, estimatedDelivery);
    setShowDeliveryForm(false);
    setDeliveryAddress('');
    setDeliveryTime('');
  };

  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      border: '1px solid #e0e0e0',
      marginBottom: '20px'
    }}>
      <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>Shopping Cart</h3>
      {items.length === 0 ? (
        <p style={{ fontSize: '16px', color: '#666' }}>Your cart is empty.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px' }}>
          {items.map(item => (
            <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: '10px', borderBottom: '1px solid #eee' }}>
              <div>
                <span style={{ fontSize: '16px', fontWeight: 'bold' }}>{item.name}</span>
                <br />
                <span style={{ fontSize: '14px', color: '#666' }}>{item.price} x {item.quantity}</span>
              </div>
              <div>
                <button onClick={() => onAdd(item.id)} style={{
                  backgroundColor: '#28a745',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '5px 10px',
                  marginRight: '5px',
                  cursor: 'pointer'
                }}>+</button>
                <button onClick={() => onRemove(item.id)} style={{
                  backgroundColor: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '5px 10px',
                  cursor: 'pointer'
                }}>-</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {showDeliveryForm && (
        <div style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '20px',
          backgroundColor: '#f9f9f9'
        }}>
          <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Delivery Details</h4>
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Delivery Address:</label>
            <textarea
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Enter your full delivery address"
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px',
                resize: 'vertical',
                minHeight: '60px'
              }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Preferred Delivery Time:</label>
            <input
              type="time"
              value={deliveryTime}
              onChange={(e) => setDeliveryTime(e.target.value)}
              style={{
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px'
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handleConfirmCheckout} style={{
              backgroundColor: '#007bff',
              color: '#fff',
              padding: '8px 16px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Confirm Order</button>
            <button onClick={() => setShowDeliveryForm(false)} style={{
              backgroundColor: '#6c757d',
              color: '#fff',
              padding: '8px 16px',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>Total: ₵{total.toFixed(2)}</p>
        <button onClick={handleCheckoutClick} disabled={items.length === 0} style={{
          backgroundColor: '#007bff',
          color: '#fff',
          padding: '12px 20px',
          borderRadius: '8px',
          border: 'none',
          fontWeight: 'bold',
          cursor: items.length === 0 ? 'not-allowed' : 'pointer',
          opacity: items.length === 0 ? 0.5 : 1
        }}>Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
