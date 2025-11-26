import { useEffect, useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
// Removed redundant Navbar import to avoid double navbars
// import Navbar from '../components/Navbar';
import AIDigitalTwin from '../components/AIDigitalTwin';
import { useMockData } from '../components/MockDataProvider';
import ChronicDiseaseCompanion from '../components/ChronicDiseaseCompanion';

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

interface UserData {
  age: number;
  vitals: {
    bloodPressure: { systolic: number; diastolic: number };
    heartRate: number;
    weight: number;
    height: number;
  };
  lifestyle: {
    exerciseFrequency: number; // days per week
    smoking: boolean;
    alcoholConsumption: number; // drinks per week
    dietQuality: number; // 1-10 scale
  };
  symptoms: string[];
  medicalHistory: string[];
}

interface HealthData {
  appointments: Appointment[];
  prescriptions: Prescription[];
  ePharmacyOrders: EPharmacyOrder[];
  symptomChecks: SymptomCheck[];
  userData?: UserData;
}

const Dashboard = () => {
  const { userData } = useMockData();
  const [healthData, setHealthData] = useState<HealthData | null>(null);

  useEffect(() => {
    const healthInfo = localStorage.getItem('healthData');
    if (healthInfo) {
      setHealthData(JSON.parse(healthInfo));
    }
  }, []);

  if (!userData) {
    return <div>Loading user data...</div>;
  }

  return (
    <div className="App" style={{ backgroundColor: '#f6f8fb', minHeight: '100vh', padding: '2rem' }}>
      {/* Header Section */}
      <div className="welcome-header" style={{ maxWidth: '1200px', margin: '0 auto', marginBottom: '2rem', padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h1 className="welcome-title" style={{ fontSize: '2.75rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.5rem' }}>Welcome to Your Dashboard</h1>
        <p className="welcome-subtitle" style={{ fontSize: '1.15rem', color: '#34495e', marginBottom: '1rem' }}>
          Age: <span style={{ fontWeight: '700', color: '#3498db' }}>{userData.age}</span>
        </p>
        <p className="welcome-description" style={{ fontSize: '1rem', color: '#7f8c8d' }}>
          Here's a consolidated overview of your health stats and activities. Stay updated to manage your well-being effectively.
        </p>
      </div>

      {/* Main Grid Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Appointments Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>
              Upcoming Appointments
            </h2>
            {healthData?.appointments && healthData.appointments.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {healthData.appointments.map((appointment) => (
                  <li key={appointment.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                    <strong>{appointment.type}</strong> with {appointment.doctor} on {appointment.date} at {appointment.time}
                  </li>
                ))}
              </ul>
            ) : (
              <>
                <p style={{ fontSize: '1.15rem', color: '#34495e', marginBottom: '0.5rem' }}>No upcoming appointments.</p>
                <p style={{ fontSize: '1rem', color: '#7f8c8d' }}>You have no scheduled appointments at this time.</p>
              </>
            )}
          </CardContent>
        </Card>

        {/* Prescriptions Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745' }}>
              Current Prescriptions
            </h2>
            {healthData?.prescriptions && healthData.prescriptions.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {healthData.prescriptions.map((prescription) => (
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
            {healthData?.ePharmacyOrders && healthData.ePharmacyOrders.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {healthData.ePharmacyOrders.map((order) => (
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

        {/* Health Summary Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>Upcoming Appointments</h2>
            <p style={{ fontSize: '1.15rem', color: '#34495e', marginBottom: '0.5rem' }}>No upcoming appointments.</p>
            <p style={{ fontSize: '1rem', color: '#7f8c8d' }}>You have no scheduled appointments at this time.</p>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745' }}>Current Prescriptions</h2>
            <p>No current prescriptions.</p>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffc107' }}>Recent E-Pharmacy Orders</h2>
            <p>No recent orders.</p>
          </CardContent>
        </Card>

        {/* Symptom Checker History Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#dc3545' }}>
              Symptom Checker History
            </h2>
            {healthData?.symptomChecks && healthData.symptomChecks.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {healthData.symptomChecks.map((check) => (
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

        {/* AI Digital Twin Section */}
        {userData && (
          <>
            <ChronicDiseaseCompanion
              diabetes={{
                trends: 'Blood sugar levels slightly elevated over last month.',
                alerts: ['Check blood sugar daily', 'Schedule quarterly HbA1c test'],
                medicineReminders: ['Metformin: 500mg twice daily'],
              }}
              bloodPressure={{
                trends: 'Blood pressure readings mostly within normal range.',
                alerts: [],
                medicineReminders: ['Lisinopril: 10mg once daily'],
              }}
              asthma={{
                trends: 'Asthma symptoms stable with occasional mild wheezing.',
                alerts: ['Avoid allergens and strong scents'],
                medicineReminders: ['Albuterol inhaler: as needed'],
              }}
              pregnancy={{
                trends: 'Pregnancy progressing normally at 20 weeks.',
                alerts: ['Next OB/GYN appointment in 2 weeks'],
                medicineReminders: ['Prenatal vitamins: daily'],
              }}
            />
            <div style={{ gridColumn: '1 / -1' }}>
              <AIDigitalTwin userData={userData} />
            </div>
          </>
        )}
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <p style={{ fontSize: '1rem', color: '#666' }}>
          Explore more services: <a href="/services" style={{ color: '#007bff', textDecoration: 'none' }}>View All Services</a> |{' '}
          <a href="/health-insurance" style={{ color: '#007bff', textDecoration: 'none' }}>
            Health Insurance
          </a>
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
