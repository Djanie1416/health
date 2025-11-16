import React, { useState, useEffect } from 'react';

export interface Order {
  id: string;
  items: { name: string; quantity: number }[];
  total: number;
  status: 'Ordered' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  timestamp: Date;
  deliveryAddress?: string;
  estimatedDelivery?: Date;
  progress?: number; // 0-100
  currentLocation?: { lat: number; lng: number; address: string };
}

interface DeliveryTrackerProps {
  orders: Order[];
  onUpdateOrder?: (orderId: string, updates: Partial<Order>) => void;
}

const DeliveryTracker: React.FC<DeliveryTrackerProps> = ({ orders, onUpdateOrder }) => {
  const [activeOrders, setActiveOrders] = useState<Order[]>(orders.filter(o => o.status !== 'Delivered'));
  const [showMap, setShowMap] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveOrders(prevOrders =>
        prevOrders.map(order => {
          let newStatus = order.status;
          let newProgress = order.progress || 0;
          let newLocation = order.currentLocation;

          if (order.status === 'Ordered' && newProgress < 25) {
            newProgress = Math.min(newProgress + 5, 25);
          } else if (order.status === 'Ordered' && newProgress >= 25) {
            newStatus = 'Preparing';
            newProgress = 25;
          } else if (order.status === 'Preparing' && newProgress < 75) {
            newProgress = Math.min(newProgress + 5, 75);
          } else if (order.status === 'Preparing' && newProgress >= 75) {
            newStatus = 'Out for Delivery';
            newProgress = 75;
            // Initialize location when out for delivery
            newLocation = { lat: 5.6037, lng: -0.1870, address: 'Pharmacy Warehouse, Accra' }; // Example starting point
          } else if (order.status === 'Out for Delivery' && newProgress < 100) {
            newProgress = Math.min(newProgress + 5, 100);
            // Simulate movement towards delivery address
            if (newLocation) {
              const progressRatio = newProgress / 100;
              const targetLat = 5.6037 + (Math.random() - 0.5) * 0.01; // Simulate towards random nearby location
              const targetLng = -0.1870 + (Math.random() - 0.5) * 0.01;
              newLocation = {
                lat: 5.6037 + (targetLat - 5.6037) * progressRatio,
                lng: -0.1870 + (targetLng + 0.1870) * progressRatio,
                address: progressRatio > 0.8 ? order.deliveryAddress || 'Delivery Address' : 'En Route'
              };
            }
          } else if (order.status === 'Out for Delivery' && newProgress >= 100) {
            newStatus = 'Delivered';
            newProgress = 100;
            newLocation = { lat: 5.6037 + (Math.random() - 0.5) * 0.01, lng: -0.1870 + (Math.random() - 0.5) * 0.01, address: order.deliveryAddress || 'Delivery Address' };
            // Notify user
            if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
              new Notification(`Order ${order.id} Delivered!`, {
                body: 'Your order has been successfully delivered.',
                icon: '/favicon.ico'
              });
            } else {
              alert(`Order ${order.id} has been delivered!`);
            }
          }

          const updatedOrder = { ...order, status: newStatus, progress: newProgress, currentLocation: newLocation };
          if (onUpdateOrder) onUpdateOrder(order.id, updatedOrder);
          return updatedOrder;
        }).filter(o => o.status !== 'Delivered')
      );
    }, 5000); // Update every 5 seconds for smoother progress

    return () => clearInterval(interval);
  }, [onUpdateOrder]);

  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      border: '1px solid #e0e0e0',
      marginBottom: '20px'
    }}>
      <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>Delivery Tracking</h3>
      {activeOrders.length === 0 ? (
        <p style={{ fontSize: '16px', color: '#666' }}>No active deliveries.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {activeOrders.map(order => (
            <li key={order.id} style={{ marginBottom: '15px', padding: '15px', border: '1px solid #eee', borderRadius: '8px' }}>
              <p style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '5px' }}>Order #{order.id}</p>
              <p style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                Items: {order.items.map(item => `${item.name} (x${item.quantity})`).join(', ')}
              </p>
              <p style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Total: ₵{order.total.toFixed(2)}</p>
              {order.deliveryAddress && (
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>Delivery Address: {order.deliveryAddress}</p>
              )}
              {order.estimatedDelivery && (
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                  Estimated Delivery: {order.estimatedDelivery.toLocaleString()}
                </p>
              )}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: order.status === 'Delivered' ? '#28a745' : '#007bff',
                  marginRight: '10px'
                }}>{order.status}</span>
                {order.status !== 'Delivered' && (
                  <div style={{ flex: 1, height: '8px', backgroundColor: '#eee', borderRadius: '4px', marginRight: '10px' }}>
                    <div style={{
                      height: '100%',
                      backgroundColor: '#007bff',
                      borderRadius: '4px',
                      width: `${order.progress || 0}%`,
                      transition: 'width 0.5s ease'
                    }}></div>
                  </div>
                )}
                <span style={{ fontSize: '12px', color: '#666' }}>{order.progress || 0}%</span>
              </div>
              {order.status === 'Out for Delivery' && order.currentLocation && (
                <div style={{ marginTop: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                    🚚 Live Tracking: {order.currentLocation.address}
                  </div>
                  <button
                    onClick={() => setShowMap(prev => ({ ...prev, [order.id]: !prev[order.id] }))}
                    style={{
                      fontSize: '12px',
                      padding: '5px 10px',
                      backgroundColor: '#007bff',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    {showMap[order.id] ? 'Hide Map' : 'Show Map'}
                  </button>
                  {showMap[order.id] && (
                    <div style={{
                      marginTop: '10px',
                      width: '100%',
                      height: '200px',
                      backgroundColor: '#f0f0f0',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      color: '#666'
                    }}>
                      🗺️ Map View: Delivery at {order.currentLocation.lat.toFixed(4)}, {order.currentLocation.lng.toFixed(4)}
                      <br />
                      <span style={{ fontSize: '12px' }}>Real-time location simulation</span>
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DeliveryTracker;
