import React, { useState, useEffect } from 'react';

export interface Prescription {
  id: string;
  drugName: string;
  dosage: string;
  frequency: string;
  refillDate: Date;
  reminderSet: boolean;
}

interface PrescriptionManagerProps {
  prescriptions: Prescription[];
  onAddPrescription: (prescription: Omit<Prescription, 'id'>) => void;
  onToggleReminder: (id: string) => void;
}

const PrescriptionManager: React.FC<PrescriptionManagerProps> = ({ prescriptions, onAddPrescription, onToggleReminder }) => {
  const [newPrescription, setNewPrescription] = useState({
    drugName: '',
    dosage: '',
    frequency: '',
    refillDate: '',
    reminderSet: false
  });
  const [reminders, setReminders] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    // Set up reminders for prescriptions with reminders enabled
    prescriptions.forEach(prescription => {
      if (prescription.reminderSet && !reminders[prescription.id]) {
        const timeUntilRefill = prescription.refillDate.getTime() - Date.now();
        if (timeUntilRefill > 0) {
          const timeout = setTimeout(() => {
            alert(`Reminder: Time to refill ${prescription.drugName}!`);
            setReminders(prev => {
              const newReminders = { ...prev };
              delete newReminders[prescription.id];
              return newReminders;
            });
          }, timeUntilRefill);
          setReminders(prev => ({ ...prev, [prescription.id]: timeout }));
        }
      } else if (!prescription.reminderSet && reminders[prescription.id]) {
        clearTimeout(reminders[prescription.id]);
        setReminders(prev => {
          const newReminders = { ...prev };
          delete newReminders[prescription.id];
          return newReminders;
        });
      }
    });

    return () => {
      Object.values(reminders).forEach(clearTimeout);
    };
  }, [prescriptions, reminders]);

  const handleAddPrescription = () => {
    if (newPrescription.drugName && newPrescription.dosage && newPrescription.frequency && newPrescription.refillDate) {
      onAddPrescription({
        ...newPrescription,
        refillDate: new Date(newPrescription.refillDate)
      });
      setNewPrescription({
        drugName: '',
        dosage: '',
        frequency: '',
        refillDate: '',
        reminderSet: false
      });
    }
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
      <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px', color: '#333' }}>Prescription Management</h3>

      {/* Add Prescription Form */}
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #eee', borderRadius: '8px' }}>
        <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Add New Prescription</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Drug Name"
            value={newPrescription.drugName}
            onChange={(e) => setNewPrescription({ ...newPrescription, drugName: e.target.value })}
            style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          <input
            type="text"
            placeholder="Dosage (e.g., 500mg)"
            value={newPrescription.dosage}
            onChange={(e) => setNewPrescription({ ...newPrescription, dosage: e.target.value })}
            style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          <input
            type="text"
            placeholder="Frequency (e.g., Twice daily)"
            value={newPrescription.frequency}
            onChange={(e) => setNewPrescription({ ...newPrescription, frequency: e.target.value })}
            style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
          <input
            type="date"
            value={newPrescription.refillDate}
            onChange={(e) => setNewPrescription({ ...newPrescription, refillDate: e.target.value })}
            style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={newPrescription.reminderSet}
            onChange={(e) => setNewPrescription({ ...newPrescription, reminderSet: e.target.checked })}
            style={{ marginRight: '8px' }}
          />
          <label style={{ fontSize: '14px' }}>Set refill reminder</label>
        </div>
        <button onClick={handleAddPrescription} style={{
          backgroundColor: '#28a745',
          color: '#fff',
          padding: '8px 16px',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>Add Prescription</button>
      </div>

      {/* Prescription List */}
      <div>
        <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Your Prescriptions</h4>
        {prescriptions.length === 0 ? (
          <p style={{ fontSize: '14px', color: '#666' }}>No prescriptions added yet.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {prescriptions.map(prescription => (
              <li key={prescription.id} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #eee', borderRadius: '4px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '16px', fontWeight: 'bold', margin: 0 }}>{prescription.drugName}</p>
                    <p style={{ fontSize: '14px', color: '#666', margin: '5px 0' }}>
                      {prescription.dosage} - {prescription.frequency}
                    </p>
                    <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
                      Refill: {prescription.refillDate.toLocaleDateString()}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <input
                      type="checkbox"
                      checked={prescription.reminderSet}
                      onChange={() => onToggleReminder(prescription.id)}
                      style={{ marginRight: '8px' }}
                    />
                    <label style={{ fontSize: '12px' }}>Reminder</label>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PrescriptionManager;
