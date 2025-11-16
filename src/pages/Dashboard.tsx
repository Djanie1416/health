import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import Navbar from '../components/Navbar';

interface User {
  fullName: string;
  email: string;
  password: string;
  signupDate: string;
}

interface Appointment {
  id: number;
  date: string;
  time: string;
  doctor: string;
  type: string;
}

interface Prescription {
  id: number;
  medication: string;
  dosage: string;
  frequency: string;
  startDate: string;
}

interface EPharmacyOrder {
  id: number;
  item: string;
  quantity: number;
  status: string;
  date: string;
}

interface SymptomCheck {
  id: number;
  symptoms: string;
  result: string;
  date: string;
}

interface HealthData {
  appointments: Appointment[];
  prescriptions: Prescription[];
  ePharmacyOrders: EPharmacyOrder[];
  symptomChecks: SymptomCheck[];
}

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [healthData, setHealthData] = useState<HealthData | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    const healthInfo = localStorage.getItem('healthData');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    if (healthInfo) {
      setHealthData(JSON.parse(healthInfo));
    }
  }, []);

  if (!user) {
    return <div>Please sign up to access your dashboard.</div>;
  }

  return (
    <div className="App" style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '2rem', backgroundColor: '#f9f9f9' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#333' }}>
          Welcome to Your Dashboard, {user.fullName}!
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
          Here's an overview of your health services and activities.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Appointments Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>
              Upcoming Appointments
            </h2>
            {healthData.appointments && healthData.appointments.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {healthData.appointments.map(appointment => (
                  <li key={appointment.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                    <strong>{appointment.type}</strong> with {appointment.doctor} on {appointment.date} at {appointment.time}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No upcoming appointments.</p>
            )}
          </CardContent>
        </Card>

        {/* Prescriptions Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745' }}>
              Current Prescriptions
            </h2>
            {healthData.prescriptions && healthData.prescriptions.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {healthData.prescriptions.map(prescription => (
                  <li key={prescription.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                    <strong>{prescription.medication}</strong> - {prescription.dosage}, {prescription.frequency}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No current prescriptions.</p>
            )}
          </CardContent>
        </Card>

        {/* E-Pharmacy Orders Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffc107' }}>
              Recent E-Pharmacy Orders
            </h2>
            {healthData.ePharmacyOrders && healthData.ePharmacyOrders.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {healthData.ePharmacyOrders.map(order => (
                  <li key={order.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                    <strong>{order.item}</strong> (Qty: {order.quantity}) - {order.status} on {order.date}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No recent orders.</p>
            )}
          </CardContent>
        </Card>

        {/* Symptom Checker History Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#dc3545' }}>
              Symptom Checker History
            </h2>
            {healthData.symptomChecks && healthData.symptomChecks.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {healthData.symptomChecks.map(check => (
                  <li key={check.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                    <strong>Symptoms:</strong> {check.symptoms} - <strong>Result:</strong> {check.result} ({check.date})
                  </li>
                ))}
              </ul>
            ) : (
              <p>No symptom checks recorded.</p>
            )}
          </CardContent>
        </Card>
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '1rem', color: '#666' }}>
            Explore more services: <a href="/services" style={{ color: '#007bff', textDecoration: 'none' }}>View All Services</a> | <a href="/health-insurance" style={{ color: '#007bff', textDecoration: 'none' }}>Health Insurance</a>
          </p>
        </div>
      </main>

    </div>
  );
};

export default Dashboard;
