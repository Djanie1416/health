import React, { useState } from 'react';
import Footer from '../components/Footer';

const ConsultDoctor = () => {
  const [showModal, setShowModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [consultationMode, setConsultationMode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
    phoneNumber: '',
    network: ''
  });

  const handleConsultClick = (doctorName) => {
    console.log('Consult button clicked for:', doctorName);
    setSelectedDoctor(doctorName);
    setShowPaymentModal(true);
  };

  const handlePayment = (mode) => {
    setConsultationMode(mode);
    setShowPaymentModal(false);
    setShowModal(true);
  };

  const startConsultation = (mode) => {
    setConsultationMode(mode);
    setShowModal(false);
    // Simulate starting consultation
    if (mode === 'video') {
      alert(`Starting instant video call with ${selectedDoctor}`);
      // Here you would integrate video calling logic, e.g., WebRTC or a service like Twilio
    } else if (mode === 'chat') {
      alert(`Starting instant chat with ${selectedDoctor}`);
      // Here you would open a chat interface
    }
  };

  const processPayment = () => {
    // Simulate payment processing
    alert('Payment processed successfully! Proceeding to consultation.');
    setShowPaymentModal(false);
    setShowModal(true);
  };

  return (
    <div style={{ background: '#f3f7fb', overflowX: 'hidden', fontFamily: '"Times New Roman", Times, serif' }}>
      {/* Hero Section */}
      <section style={{
        textAlign: 'center',
        padding: '140px 30px 60px',
        background: '#e3f2fd',
        color: '#0d47a1',
        animation: 'fadeDown 1.2s ease'
      }}>
        {/* Narrow centered hero card */}
        <div style={{ maxWidth: 920, margin: '0 auto', padding: '36px 28px', borderRadius: 18, background: 'rgba(255,255,255,0.9)', boxShadow: '0 6px 30px rgba(2,6,23,0.06)' }}>
          <h1 style={{ fontSize: '2.4em', marginBottom: '12px' }}>Consult Our Certified Doctors 👨‍⚕️</h1>
          <p style={{ fontSize: '1.05em', color: '#333', margin: 0 }}>Choose from our top specialists for chat or video consultations — anytime, anywhere.</p>
        </div>
      </section>

      {/* Doctors Section */}
      <section style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px',
        padding: '50px 80px',
        background: '#f8fbff'
      }}>
        {/* Doctor Cards */}
        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1531123414780-f8f20f81b61c?auto=format&fit=crop&w=400&q=80" alt="Dr. Kwame Mensah" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Kwame Mensah</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Cardiologist</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Over 10 years experience in heart and blood vessel health.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 Korle Bu Teaching Hospital, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Fri: 9AM-5PM | Sat: 10AM-2PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.8</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 150 / Video | GH₵ 90 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Kwame Mensah')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" alt="Dr. Akosua Ofori" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Akosua Ofori</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Dermatologist</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Specialist in skincare, acne, and allergies.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 37 Military Hospital, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Tue-Sat: 8AM-4PM | Sun: 10AM-1PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.9</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 120 / Video | GH₵ 80 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Akosua Ofori')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" alt="Dr. Michael Owusu" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Michael Owusu</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">General Practitioner</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Offers primary care, prescriptions, and follow-up advice.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 Ridge Hospital, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Sat: 8AM-6PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.7</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 100 / Video | GH₵ 70 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Michael Owusu')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80" alt="Dr. Yaa Boateng" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Yaa Boateng</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Pediatrician</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Expert in child and adolescent care with 8 years experience.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 Princess Marie Louise Children's Hospital, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Fri: 8AM-4PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.9</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 130 / Video | GH₵ 85 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Yaa Boateng')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=400&q=80" alt="Dr. Emmanuel Tetteh" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Emmanuel Tetteh</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Neurologist</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Specialized in brain and nerve system conditions.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 University of Ghana Medical Centre, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Fri: 9AM-5PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.6</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 180 / Video | GH₵ 120 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Emmanuel Tetteh')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=400&q=80" alt="Dr. Ama Larbi" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Ama Larbi</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Gynecologist</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Expert in women's health, pregnancy, and fertility.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 Trust Hospital, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Fri: 8AM-4PM | Sat: 9AM-1PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 5.0</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 160 / Video | GH₵ 110 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Ama Larbi')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80" alt="Dr. Felix Aidoo" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Felix Aidoo</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Psychiatrist</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Focus on mental health, therapy, and stress management.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 Accra Psychiatric Hospital, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Fri: 9AM-5PM | Sat: 10AM-2PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.8</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 140 / Video | GH₵ 95 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Felix Aidoo')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1547423876-1f2a3a1c60a1?auto=format&fit=crop&w=400&q=80" alt="Dr. Rose Abena" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Rose Abena</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Nutritionist</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Guides healthy diets and fitness-oriented lifestyles.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 Wellness Clinic, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Fri: 8AM-6PM | Sat: 9AM-3PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.7</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 100 / Video | GH₵ 70 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Rose Abena')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1542089363-9a30dbdfd9c2?auto=format&fit=crop&w=400&q=80" alt="Dr. Samuel Amankwah" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Samuel Amankwah</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Orthopedic Surgeon</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Handles bone and joint injuries and post-surgery recovery.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 Orthopedic Center, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Fri: 9AM-5PM | Sat: 10AM-2PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.6</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 190 / Video | GH₵ 130 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Samuel Amankwah')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>

        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          padding: '25px',
          textAlign: 'center',
          transition: 'all 0.4s ease'
        }}>
          <img src="https://images.unsplash.com/photo-1524504388940-262c2f1b5a3b?auto=format&fit=crop&w=400&q=80" alt="Dr. Nana Serwaa" style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            objectFit: 'cover',
            marginBottom: '15px',
            border: '3px solid #1e88e5'
          }} />
          <h3 style={{ color: '#1e88e5', fontSize: '1.3em', marginBottom: '5px' }}>Dr. Nana Serwaa</h3>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }} className="specialty">Ophthalmologist</p>
          <p style={{ color: '#555', fontSize: '0.95em', marginBottom: '10px' }}>Eye and vision specialist with over 12 years experience.</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '5px' }}>📍 Eye Care Clinic, Accra</p>
          <p style={{ color: '#666', fontSize: '0.85em', marginBottom: '10px' }}>🕒 Mon-Fri: 8AM-5PM | Sat: 9AM-1PM</p>
          <p style={{ color: '#ffb300', fontWeight: 'bold' }} className="rating">⭐ 4.9</p>
          <p style={{ marginTop: '10px', fontSize: '0.95em', color: '#2e7d32', fontWeight: 'bold' }} className="price">GH₵ 150 / Video | GH₵ 100 / Chat</p>
          <button onClick={() => handleConsultClick('Dr. Nana Serwaa')} style={{
            marginTop: '15px',
            background: '#1e88e5',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Consult</button>
        </div>
      </section>

      {/* Scheduling Section */}
      <section style={{
        background: '#e8f5e9',
        textAlign: 'center',
        padding: '80px 40px'
      }}>
        <h2 style={{ color: '#1e88e5', fontSize: '2.2em', marginBottom: '20px' }}>Book a Consultation</h2>
        <p style={{ color: '#333', fontSize: '1em', marginBottom: '30px' }}>Select your preferred doctor and schedule your appointment.</p>

        <form style={{
          display: 'inline-block',
          background: 'white',
          padding: '25px',
          borderRadius: '20px',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)'
        }}>
          <select required style={{
            padding: '10px 15px',
            margin: '10px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            outline: 'none',
            fontSize: '1em'
          }}>
            <option value="">Choose Doctor</option>
            <option>Dr. Kwame Mensah</option>
            <option>Dr. Akosua Ofori</option>
            <option>Dr. Michael Owusu</option>
            <option>Dr. Yaa Boateng</option>
            <option>Dr. Emmanuel Tetteh</option>
            <option>Dr. Ama Larbi</option>
            <option>Dr. Felix Aidoo</option>
            <option>Dr. Rose Abena</option>
            <option>Dr. Samuel Amankwah</option>
            <option>Dr. Nana Serwaa</option>
          </select>

          <select required style={{
            padding: '10px 15px',
            margin: '10px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            outline: 'none',
            fontSize: '1em'
          }}>
            <option value="">Consultation Mode</option>
            <option>Video Call</option>
            <option>Chat</option>
          </select>

          <input type="date" required style={{
            padding: '10px 15px',
            margin: '10px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            outline: 'none',
            fontSize: '1em',
            cursor: 'pointer'
          }} />
          <input type="time" required style={{
            padding: '10px 15px',
            margin: '10px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            outline: 'none',
            fontSize: '1em',
            cursor: 'pointer'
          }} />
          <button type="submit" style={{
            background: '#1e88e5',
            color: 'white',
            border: 'none',
            padding: '12px 30px',
            borderRadius: '25px',
            fontSize: '1em',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>Schedule Appointment</button>
        </form>
      </section>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '20px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
            textAlign: 'center',
            maxWidth: '500px',
            width: '90%'
          }}>
            <h3 style={{ color: '#1e88e5', marginBottom: '20px' }}>Payment Required</h3>
            <p style={{ marginBottom: '20px', color: '#555' }}>Please select your payment method and enter details to proceed with the consultation.</p>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>Payment Method:</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ marginRight: '5px' }}
                  />
                  Credit/Debit Card
                </label>
                <label style={{ display: 'flex', alignItems: 'center' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="momo"
                    checked={paymentMethod === 'momo'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ marginRight: '5px' }}
                  />
                  Mobile Money (MoMo)
                </label>
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); processPayment(); }}>
              {(paymentMethod === 'card' ?
                <>
                  <input
                    type="text"
                    placeholder="Card Number"
                    value={paymentDetails.cardNumber}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      margin: '10px 0',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      fontSize: '1em'
                    }}
                    required
                  />
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={paymentDetails.expiryDate}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, expiryDate: e.target.value })}
                    style={{
                      width: '48%',
                      padding: '10px',
                      margin: '10px 1%',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      fontSize: '1em'
                    }}
                    required
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    value={paymentDetails.cvv}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, cvv: e.target.value })}
                    style={{
                      width: '48%',
                      padding: '10px',
                      margin: '10px 1%',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      fontSize: '1em'
                    }}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Cardholder Name"
                    value={paymentDetails.name}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      margin: '10px 0',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      fontSize: '1em'
                    }}
                    required
                  />
                </>
               :
                <>
                  <input
                    type="text"
                    placeholder="Phone Number"
                    value={paymentDetails.phoneNumber}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, phoneNumber: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      margin: '10px 0',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      fontSize: '1em'
                    }}
                    required
                  />
                  <select
                    value={paymentDetails.network}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, network: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      margin: '10px 0',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      fontSize: '1em'
                    }}
                    required
                  >
                    <option value="">Select Network</option>
                    <option value="MTN">MTN</option>
                    <option value="Vodafone">Vodafone</option>
                    <option value="AirtelTigo">AirtelTigo</option>
                    <option value="Glo">Glo</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={paymentDetails.name}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px',
                      margin: '10px 0',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      fontSize: '1em'
                    }}
                    required
                  />
                </>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
                <button onClick={() => handlePayment('video')} style={{
                  background: '#1e88e5',
                  border: 'none',
                  color: 'white',
                  padding: '12px 25px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>Pay for Video Call</button>
                <button onClick={() => handlePayment('chat')} style={{
                  background: '#4caf50',
                  border: 'none',
                  color: 'white',
                  padding: '12px 25px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>Pay for Chat</button>
              </div>
            </form>
            <button onClick={() => setShowPaymentModal(false)} style={{
              marginTop: '20px',
              background: 'transparent',
              border: 'none',
              color: '#999',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Modal for Consultation Mode */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '30px',
            borderRadius: '20px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
            textAlign: 'center',
            maxWidth: '400px',
            width: '90%'
          }}>
            <h3 style={{ color: '#1e88e5', marginBottom: '20px' }}>Choose Consultation Mode</h3>
            <p style={{ marginBottom: '30px', color: '#555' }}>How would you like to consult with {selectedDoctor}?</p>
            <div style={{ display: 'flex', justifyContent: 'space-around' }}>
              <button onClick={() => startConsultation('video')} style={{
                background: '#1e88e5',
                border: 'none',
                color: 'white',
                padding: '12px 25px',
                borderRadius: '25px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>Video Call</button>
              <button onClick={() => startConsultation('chat')} style={{
                background: '#4caf50',
                border: 'none',
                color: 'white',
                padding: '12px 25px',
                borderRadius: '25px',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>Chat</button>
            </div>
            <button onClick={() => setShowModal(false)} style={{
              marginTop: '20px',
              background: 'transparent',
              border: 'none',
              color: '#999',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}>Cancel</button>
          </div>
        </div>
      )}


    </div>
  );
};

export default ConsultDoctor;
