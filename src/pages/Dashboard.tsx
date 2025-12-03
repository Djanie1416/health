import { useEffect, useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
// Removed redundant Navbar import to avoid double navbars
// import Navbar from '../components/Navbar';

import { useMockData } from '../components/MockDataProvider';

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

interface LabTest {
  id: number;
  testName: string;
  status: 'pending' | 'in_progress' | 'completed';
  dateBooked: string;
  dateCompleted?: string;
  results?: string;
  technician?: string;
  urgent?: boolean;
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
  labTests: LabTest[];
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
    return <div style={{ fontFamily: 'Times New Roman, serif' }}>Loading user data...</div>;
  }

  return (
    <div className="App" style={{ backgroundColor: '#f6f8fb', minHeight: '100vh', padding: '2rem', fontFamily: 'Times New Roman, serif' }}>
      {/* Header Section */}
      <div className="welcome-header" style={{ maxWidth: '1200px', margin: '0 auto', marginBottom: '2rem', padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontFamily: 'Times New Roman, serif' }}>
        <h1 className="welcome-title" style={{ fontSize: '2.75rem', fontWeight: '700', color: '#2c3e50', marginBottom: '0.5rem', fontFamily: 'Times New Roman, serif' }}>Welcome to Your Dashboard</h1>
        <p className="welcome-subtitle" style={{ fontSize: '1.15rem', color: '#34495e', marginBottom: '1rem', fontFamily: 'Times New Roman, serif' }}>
          Age: <span style={{ fontWeight: '700', color: '#3498db', fontFamily: 'Times New Roman, serif' }}>{userData.age}</span>
        </p>
        <p className="welcome-description" style={{ fontSize: '1rem', color: '#7f8c8d', fontFamily: 'Times New Roman, serif' }}>
          Here's a consolidated overview of your health stats and activities. Stay updated to manage your well-being effectively.
        </p>
      </div>

      {/* Main Grid Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {/* Appointments Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff', fontFamily: 'Times New Roman, serif' }}>
              Upcoming Appointments
            </h2>
            {healthData?.appointments && healthData.appointments.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0, fontFamily: 'Times New Roman, serif' }}>
                {healthData.appointments.map((appointment) => (
                  <li key={appointment.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem', fontFamily: 'Times New Roman, serif' }}>
                    <strong>{appointment.type}</strong> with {appointment.doctor} on {appointment.date} at {appointment.time}
                  </li>
                ))}
              </ul>
            ) : (
              <>
                <p style={{ fontSize: '1.15rem', color: '#34495e', marginBottom: '0.5rem', fontFamily: 'Times New Roman, serif' }}>No upcoming appointments.</p>
                <p style={{ fontSize: '1rem', color: '#7f8c8d', fontFamily: 'Times New Roman, serif' }}>You have no scheduled appointments at this time.</p>
              </>
            )}
          </CardContent>
        </Card>

        {/* Prescriptions Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745', fontFamily: 'Times New Roman, serif' }}>
              Current Prescriptions
            </h2>
            {healthData?.prescriptions && healthData.prescriptions.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0, fontFamily: 'Times New Roman, serif' }}>
                {healthData.prescriptions.map((prescription) => (
                  <li key={prescription.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem', fontFamily: 'Times New Roman, serif' }}>
                    <strong>{prescription.medication}</strong> - {prescription.dosage}, {prescription.frequency}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ fontFamily: 'Times New Roman, serif' }}>No current prescriptions.</p>
            )}
          </CardContent>
        </Card>

        {/* E-Pharmacy Orders Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffc107', fontFamily: 'Times New Roman, serif' }}>
              Recent E-Pharmacy Orders
            </h2>
            {healthData?.ePharmacyOrders && healthData.ePharmacyOrders.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0, fontFamily: 'Times New Roman, serif' }}>
                {healthData.ePharmacyOrders.map((order) => (
                  <li key={order.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem', fontFamily: 'Times New Roman, serif' }}>
                    <strong>{order.item}</strong> (Qty: {order.quantity}) - {order.status} on {order.date}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ fontFamily: 'Times New Roman, serif' }}>No recent orders.</p>
            )}
          </CardContent>
        </Card>

        {/* Health Summary Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff', fontFamily: 'Times New Roman, serif' }}>Upcoming Appointments</h2>
            <p style={{ fontSize: '1.15rem', color: '#34495e', marginBottom: '0.5rem', fontFamily: 'Times New Roman, serif' }}>No upcoming appointments.</p>
            <p style={{ fontSize: '1rem', color: '#7f8c8d', fontFamily: 'Times New Roman, serif' }}>You have no scheduled appointments at this time.</p>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745', fontFamily: 'Times New Roman, serif' }}>Current Prescriptions</h2>
            <p style={{ fontFamily: 'Times New Roman, serif' }}>No current prescriptions.</p>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffc107', fontFamily: 'Times New Roman, serif' }}>Recent E-Pharmacy Orders</h2>
            <p style={{ fontFamily: 'Times New Roman, serif' }}>No recent orders.</p>
          </CardContent>
        </Card>

        {/* Symptom Checker History Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#dc3545', fontFamily: 'Times New Roman, serif' }}>
              Symptom Checker History
            </h2>
            {healthData?.symptomChecks && healthData.symptomChecks.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0, fontFamily: 'Times New Roman, serif' }}>
                {healthData.symptomChecks.map((check) => (
                  <li key={check.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem', fontFamily: 'Times New Roman, serif' }}>
                    <strong>Symptoms:</strong> {check.symptoms} - <strong>Result:</strong> {check.result} ({check.date})
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ fontFamily: 'Times New Roman, serif' }}>No symptom checks recorded.</p>
            )}
          </CardContent>
        </Card>

        {/* Lab Test Booking Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#17a2b8', fontFamily: 'Times New Roman, serif' }}>
              Book Lab Tests
            </h2>
            <p style={{ marginBottom: '1rem', fontFamily: 'Times New Roman, serif' }}>Schedule your lab tests conveniently.</p>
            <button
              style={{
                backgroundColor: '#17a2b8',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontFamily: 'Times New Roman, serif'
              }}
              onClick={() => alert('Redirecting to lab test booking...')}
            >
              Book Now
            </button>
          </CardContent>
        </Card>

        {/* Track Lab Test Status Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffc107', fontFamily: 'Times New Roman, serif' }}>
              Track Lab Test Status
            </h2>
            {userData.labTests && userData.labTests.length > 0 ? (
              <ul style={{ listStyle: 'none', padding: 0, fontFamily: 'Times New Roman, serif' }}>
                {userData.labTests.map((test) => (
                  <li key={test.id} style={{ marginBottom: '0.5rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem', fontFamily: 'Times New Roman, serif' }}>
                    <strong>{test.testName}</strong> - Status: {test.status} (Booked: {test.dateBooked})
                    {test.status === 'completed' && test.results && (
                      <button
                        style={{
                          marginLeft: '1rem',
                          backgroundColor: '#28a745',
                          color: 'white',
                          border: 'none',
                          padding: '0.25rem 0.5rem',
                          borderRadius: '0.25rem',
                          cursor: 'pointer',
                          fontFamily: 'Times New Roman, serif'
                        }}
                        onClick={() => alert(`Downloading results for ${test.testName}`)}
                      >
                        Download Results
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ fontFamily: 'Times New Roman, serif' }}>No lab tests booked.</p>
            )}
          </CardContent>
        </Card>

        {/* Health History Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#6f42c1', fontFamily: 'Times New Roman, serif' }}>
              Health History
            </h2>
            <h3 style={{ fontFamily: 'Times New Roman, serif' }}>Medical History:</h3>
            <ul style={{ fontFamily: 'Times New Roman, serif' }}>
              {userData.medicalHistory.map((item, index) => (
                <li key={index} style={{ fontFamily: 'Times New Roman, serif' }}>{item}</li>
              ))}
            </ul>
            <h3 style={{ fontFamily: 'Times New Roman, serif' }}>Completed Lab Tests:</h3>
            {userData.labTests.filter(test => test.status === 'completed').length > 0 ? (
              <ul style={{ fontFamily: 'Times New Roman, serif' }}>
                {userData.labTests.filter(test => test.status === 'completed').map((test) => (
                  <li key={test.id} style={{ fontFamily: 'Times New Roman, serif' }}>{test.testName} - Completed on {test.dateCompleted}</li>
                ))}
              </ul>
            ) : (
              <p style={{ fontFamily: 'Times New Roman, serif' }}>No completed lab tests.</p>
            )}
          </CardContent>
        </Card>

        {/* AI Interpretations Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#e83e8c', fontFamily: 'Times New Roman, serif' }}>
              AI Interpretations
            </h2>
            <p style={{ fontFamily: 'Times New Roman, serif' }}>Get AI-powered insights on your health data.</p>
            <button
              style={{
                backgroundColor: '#e83e8c',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontFamily: 'Times New Roman, serif'
              }}
              onClick={() => alert('Generating AI interpretation...')}
            >
              Get Insights
            </button>
          </CardContent>
        </Card>

        {/* Talk to Doctors Section */}
        <Card>
          <CardContent style={{ padding: '1.5rem', fontFamily: 'Times New Roman, serif' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fd7e14', fontFamily: 'Times New Roman, serif' }}>
              Talk to Doctors
            </h2>
            <p style={{ fontFamily: 'Times New Roman, serif' }}>Connect with healthcare professionals instantly.</p>
            <button
              style={{
                backgroundColor: '#fd7e14',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontFamily: 'Times New Roman, serif'
              }}
              onClick={() => window.location.href = '/consult-doctor'}
            >
              Start Consultation
            </button>
          </CardContent>
        </Card>

      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center', fontFamily: 'Times New Roman, serif' }}>
        <p style={{ fontSize: '1rem', color: '#666', fontFamily: 'Times New Roman, serif' }}>
          Explore more services: <a href="/services" style={{ color: '#007bff', textDecoration: 'none', fontFamily: 'Times New Roman, serif' }}>View All Services</a> |{' '}
          <a href="/health-insurance" style={{ color: '#007bff', textDecoration: 'none', fontFamily: 'Times New Roman, serif' }}>
            Health Insurance
          </a>
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
