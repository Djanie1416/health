import React from 'react';

const HealthRecordsScreen: React.FC = () => {
  const records = [
    { id: '1', type: 'Blood Test', date: '2023-09-15', description: 'Complete Blood Count' },
    { id: '2', type: 'X-Ray', date: '2023-08-20', description: 'Chest X-Ray' },
    { id: '3', type: 'MRI', date: '2023-07-10', description: 'Brain MRI' },
    { id: '4', type: 'Ultrasound', date: '2023-06-05', description: 'Abdominal Ultrasound' },
  ];

  return (
    <div style={{ flex: 1, backgroundColor: '#f8f9fa', padding: '20px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>Medical Records</h1>
      <div style={{ paddingBottom: '20px' }}>
        {records.map((item) => (
          <div key={item.id} style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '10px', marginBottom: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '5px' }}>{item.type}</h3>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>{item.date}</p>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>{item.description}</p>
            <button style={{ backgroundColor: '#007bff', color: '#fff', padding: '10px', borderRadius: '50px', border: 'none', fontWeight: 'bold' }}>View/Download</button>
          </div>
        ))}
      </div>
      <button style={{ backgroundColor: '#28a745', color: '#fff', padding: '15px', borderRadius: '50px', border: 'none', fontSize: '16px', fontWeight: 'bold', marginTop: '20px' }}>📤 Upload New Record</button>
    </div>
  );
};

export default HealthRecordsScreen;
