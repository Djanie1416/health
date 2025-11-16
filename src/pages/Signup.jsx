import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    // Store user data in localStorage
    const userData = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      signupDate: new Date().toISOString()
    };
    localStorage.setItem('user', JSON.stringify(userData));

    // Initialize default health data
    const defaultHealthData = {
      appointments: [
        { id: 1, date: '2023-10-15', time: '10:00 AM', doctor: 'Dr. Smith', type: 'General Checkup' },
        { id: 2, date: '2023-11-20', time: '2:00 PM', doctor: 'Dr. Johnson', type: 'Follow-up' }
      ],
      prescriptions: [
        { id: 1, medication: 'Aspirin', dosage: '100mg', frequency: 'Once daily', startDate: '2023-09-01' },
        { id: 2, medication: 'Vitamin D', dosage: '2000 IU', frequency: 'Once daily', startDate: '2023-09-01' }
      ],
      ePharmacyOrders: [
        { id: 1, item: 'Bandages', quantity: 2, status: 'Delivered', date: '2023-09-10' }
      ],
      symptomChecks: [
        { id: 1, symptoms: 'Headache, Fatigue', result: 'Mild Dehydration', date: '2023-09-05' }
      ]
    };
    localStorage.setItem('healthData', JSON.stringify(defaultHealthData));

    // Redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="App" style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: '"Poppins", sans-serif', background: 'transparent', overflow: 'hidden' }}>
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div style={{
        background: 'white',
        width: '420px',
        borderRadius: '20px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        padding: '40px',
        transition: 'all 1s ease',
        position: 'relative',
        opacity: 1,
        transform: 'scale(1)',
        animation: 'fadeIn 2s ease-in-out forwards'
      }}>
        <h2 style={{
          fontSize: '2rem',
          fontWeight: '600',
          marginBottom: '1.5rem',
          color: 'var(--text-dark)',
          textAlign: 'center'
        }}>Sign Up</h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: 'var(--text-dark)',
              fontWeight: '500'
            }}>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: 'var(--text-dark)',
              fontWeight: '500'
            }}>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: 'var(--text-dark)',
              fontWeight: '500'
            }}>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
              placeholder="Enter your password"
              required
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: 'var(--text-dark)',
              fontWeight: '500'
            }}>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
              placeholder="Confirm your password"
              required
            />
          </div>

          <button
            type="submit"
            className="glow-button"
            style={{
              padding: '0.75rem',
              backgroundColor: 'var(--primary-green)',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            Sign Up
          </button>
        </form>

        <div style={{
          textAlign: 'center',
          marginTop: '1.5rem'
        }}>
          <p style={{ color: 'var(--text-light)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{
              color: 'var(--primary-green)',
              textDecoration: 'none',
              fontWeight: '600'
            }}>
              Login
            </Link>
          </p>
        </div>
      </div>
      </main>

    </div>
  );
};

export default Signup;
