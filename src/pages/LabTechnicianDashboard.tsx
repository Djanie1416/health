import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';

interface AssignedSample {
  id: number;
  testName: string;
  userName: string;
  status: 'received' | 'processing' | 'completed';
  dateReceived: string;
  urgent: boolean;
}

interface Consultation {
  id: number;
  patientName: string;
  doctorName: string;
  symptoms: string;
  status: 'pending' | 'in_progress' | 'completed';
  dateRequested: string;
  requiresLabTest: boolean;
}

const LabTechnicianDashboard: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userRole = localStorage.getItem('userRole');
    if (isLoggedIn !== 'true' || userRole !== 'staff') {
      navigate('/login');
    }
  }, [navigate]);

  const [assignedSamples, setAssignedSamples] = useState<AssignedSample[]>([
    { id: 1, testName: 'Blood Test', userName: 'John Doe', status: 'received', dateReceived: '2023-10-01', urgent: false },
    { id: 2, testName: 'Urine Test', userName: 'Jane Smith', status: 'processing', dateReceived: '2023-10-02', urgent: true },
    { id: 3, testName: 'X-Ray', userName: 'Bob Johnson', status: 'received', dateReceived: '2023-10-03', urgent: false },
  ]);

  const [consultations, setConsultations] = useState<Consultation[]>([
    { id: 1, patientName: 'John Doe', doctorName: 'Dr. Smith', symptoms: 'Fever and cough', status: 'pending', dateRequested: '2023-10-01', requiresLabTest: true },
    { id: 2, patientName: 'Jane Smith', doctorName: 'Dr. Johnson', symptoms: 'Headache and dizziness', status: 'in_progress', dateRequested: '2023-10-02', requiresLabTest: false },
    { id: 3, patientName: 'Bob Johnson', doctorName: 'Dr. Smith', symptoms: 'Chest pain', status: 'completed', dateRequested: '2023-10-03', requiresLabTest: true },
  ]);

  const updateStatus = (sampleId: number, newStatus: 'received' | 'processing' | 'completed') => {
    setAssignedSamples(samples =>
      samples.map(sample =>
        sample.id === sampleId ? { ...sample, status: newStatus } : sample
      )
    );
  };

  const uploadReport = (sampleId: number) => {
    alert(`Uploading report for sample ${sampleId}`);
    // In a real app, this would open a file upload dialog or form
  };

  const markUrgent = (sampleId: number) => {
    setAssignedSamples(samples =>
      samples.map(sample =>
        sample.id === sampleId ? { ...sample, urgent: !sample.urgent } : sample
      )
    );
  };

  const updateConsultationStatus = (consultationId: number, newStatus: 'pending' | 'in_progress' | 'completed') => {
    setConsultations(consultations =>
      consultations.map(consultation =>
        consultation.id === consultationId ? { ...consultation, status: newStatus } : consultation
      )
    );
  };

  const recommendLabTest = (consultationId: number) => {
    setConsultations(consultations =>
      consultations.map(consultation =>
        consultation.id === consultationId ? { ...consultation, requiresLabTest: !consultation.requiresLabTest } : consultation
      )
    );
  };

  return (
    <div style={{ backgroundColor: '#f6f8fb', minHeight: '100vh', padding: '2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem', color: '#2c3e50' }}>
          Lab Technician Dashboard
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* View Assigned Samples */}
          <Card>
            <CardContent style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>
                Assigned Samples
              </h2>
              {assignedSamples.map(sample => (
                <div key={sample.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem', backgroundColor: sample.urgent ? '#fff3cd' : 'white' }}>
                  <p><strong>{sample.testName}</strong> for {sample.userName}</p>
                  <p>Status: {sample.status} | Received: {sample.dateReceived}</p>
                  {sample.urgent && <span style={{ color: 'red', fontWeight: 'bold' }}>URGENT</span>}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Update Sample Status */}
          <Card>
            <CardContent style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745' }}>
                Update Sample Status
              </h2>
              {assignedSamples.map(sample => (
                <div key={sample.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                  <p><strong>{sample.testName}</strong> for {sample.userName} - Current: {sample.status}</p>
                  <select
                    value={sample.status}
                    onChange={(e) => updateStatus(sample.id, e.target.value as 'received' | 'processing' | 'completed')}
                    style={{ marginRight: '0.5rem', padding: '0.25rem' }}
                  >
                    <option value="received">Received</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upload Reports */}
          <Card>
            <CardContent style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffc107' }}>
                Upload Reports
              </h2>
              {assignedSamples.filter(sample => sample.status === 'completed').map(sample => (
                <div key={sample.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                  <p><strong>{sample.testName}</strong> for {sample.userName}</p>
                  <button
                    onClick={() => uploadReport(sample.id)}
                    style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                  >
                    Upload Report
                  </button>
                </div>
              ))}
              {assignedSamples.filter(sample => sample.status !== 'completed').length > 0 && (
                <p style={{ fontStyle: 'italic', color: '#666' }}>Reports can only be uploaded for completed samples.</p>
              )}
            </CardContent>
          </Card>

          {/* Mark Urgent Results */}
          <Card>
            <CardContent style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#dc3545' }}>
                Mark Urgent Results
              </h2>
              {assignedSamples.map(sample => (
                <div key={sample.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                  <p><strong>{sample.testName}</strong> for {sample.userName}</p>
                  <button
                    onClick={() => markUrgent(sample.id)}
                    style={{
                      backgroundColor: sample.urgent ? '#dc3545' : '#28a745',
                      color: 'white',
                      border: 'none',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      cursor: 'pointer'
                    }}
                  >
                    {sample.urgent ? 'Unmark Urgent' : 'Mark Urgent'}
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Doctor Consultations */}
          <Card>
            <CardContent style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#17a2b8' }}>
                Doctor Consultations
              </h2>
              {consultations.map(consultation => (
                <div key={consultation.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem', backgroundColor: consultation.requiresLabTest ? '#d1ecf1' : 'white' }}>
                  <p><strong>{consultation.patientName}</strong> - {consultation.doctorName}</p>
                  <p>Symptoms: {consultation.symptoms}</p>
                  <p>Status: {consultation.status} | Requested: {consultation.dateRequested}</p>
                  {consultation.requiresLabTest && <span style={{ color: '#17a2b8', fontWeight: 'bold' }}>LAB TEST RECOMMENDED</span>}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Update Consultation Status */}
          <Card>
            <CardContent style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#6f42c1' }}>
                Update Consultation Status
              </h2>
              {consultations.map(consultation => (
                <div key={consultation.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                  <p><strong>{consultation.patientName}</strong> - {consultation.doctorName} - Current: {consultation.status}</p>
                  <select
                    value={consultation.status}
                    onChange={(e) => updateConsultationStatus(consultation.id, e.target.value as 'pending' | 'in_progress' | 'completed')}
                    style={{ marginRight: '0.5rem', padding: '0.25rem' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recommend Lab Tests */}
          <Card>
            <CardContent style={{ padding: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fd7e14' }}>
                Recommend Lab Tests
              </h2>
              {consultations.map(consultation => (
                <div key={consultation.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                  <p><strong>{consultation.patientName}</strong> - {consultation.doctorName}</p>
                  <p>Symptoms: {consultation.symptoms}</p>
                  <button
                    onClick={() => recommendLabTest(consultation.id)}
                    style={{
                      backgroundColor: consultation.requiresLabTest ? '#dc3545' : '#28a745',
                      color: 'white',
                      border: 'none',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      cursor: 'pointer'
                    }}
                  >
                    {consultation.requiresLabTest ? 'Remove Lab Test Recommendation' : 'Recommend Lab Test'}
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LabTechnicianDashboard;
