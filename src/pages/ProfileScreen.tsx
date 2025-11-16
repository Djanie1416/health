import React from 'react';

const ProfileScreen: React.FC = () => {
  return (
    <div style={{ flex: 1, backgroundColor: '#f8f9fa' }}>
      <div style={{ backgroundColor: '#007bff', padding: '20px', alignItems: 'center', borderRadius: '20px', margin: '20px', marginBottom: '0' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff', textAlign: 'center' }}>Nii</h1>
        <p style={{ fontSize: '16px', color: '#fff', marginTop: '5px', textAlign: 'center' }}>nii@example.com</p>
      </div>

      <div style={{ backgroundColor: '#fff', margin: '20px', borderRadius: '10px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Personal Information</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', color: '#666', fontWeight: 'bold' }}>Date of Birth:</span>
          <span style={{ fontSize: '14px', color: '#333' }}>January 15, 1990</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', color: '#666', fontWeight: 'bold' }}>Phone:</span>
          <span style={{ fontSize: '14px', color: '#333' }}>+1 (555) 123-4567</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', color: '#666', fontWeight: 'bold' }}>Address:</span>
          <span style={{ fontSize: '14px', color: '#333', flex: 1, textAlign: 'right' }}>123 Health St, Wellness City, WC 12345</span>
        </div>
      </div>

      <div style={{ backgroundColor: '#fff', margin: '20px', borderRadius: '10px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Emergency Contact</h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', color: '#666', fontWeight: 'bold' }}>Name:</span>
          <span style={{ fontSize: '14px', color: '#333' }}>Jane Doe</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', color: '#666', fontWeight: 'bold' }}>Relationship:</span>
          <span style={{ fontSize: '14px', color: '#333' }}>Sister</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', color: '#666', fontWeight: 'bold' }}>Phone:</span>
          <span style={{ fontSize: '14px', color: '#333' }}>+1 (555) 987-6543</span>
        </div>
        <button style={{ backgroundColor: '#dc3545', color: '#fff', padding: '15px', borderRadius: '50px', border: 'none', fontSize: '16px', fontWeight: 'bold', marginTop: '10px', width: '100%' }}>📞 Emergency Contact</button>
      </div>

      <div style={{ backgroundColor: '#fff', margin: '20px', borderRadius: '10px', padding: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Settings</h2>
        <div style={{ paddingTop: '15px', paddingBottom: '15px', borderBottom: '1px solid #eee' }}>
          <span style={{ fontSize: '16px' }}>Notifications</span>
        </div>
        <div style={{ paddingTop: '15px', paddingBottom: '15px', borderBottom: '1px solid #eee' }}>
          <span style={{ fontSize: '16px' }}>Privacy</span>
        </div>
        <div style={{ paddingTop: '15px', paddingBottom: '15px', borderBottom: '1px solid #eee' }}>
          <span style={{ fontSize: '16px' }}>Help & Support</span>
        </div>
      </div>

      <button style={{ backgroundColor: '#6c757d', margin: '20px', padding: '15px', borderRadius: '50px', border: 'none', fontSize: '16px', fontWeight: 'bold', color: '#fff', width: 'calc(100% - 40px)' }}>Logout</button>
    </div>
  );
};

export default ProfileScreen;
