import React from 'react';
import Navbar from '../components/Navbar';

const HomeScreen: React.FC = () => {
  return (
    <div className="App" style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <main style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', fontFamily: 'Poppins, sans-serif', background: 'linear-gradient(135deg, #e3f2fd, #ffffff)', overflowX: 'hidden' }}>
        {/* Hero Section */}
        <section className="hero" style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 100px',
          background: 'linear-gradient(135deg, #dff6ff, #ffffff)',
          overflow: 'hidden'
        }}>
        <div className="hero-content" style={{
          maxWidth: '500px',
          animation: 'slideIn 1.5s ease'
        }}>
          <h1 style={{ fontSize: '2.5em', color: '#1e88e5', marginBottom: '15px' }}>Your Health, Our Priority 💙</h1>
          <p style={{ color: '#555', fontSize: '1em', marginBottom: '20px', lineHeight: '1.6' }}>
            At DNHEALTH, we provide seamless healthcare solutions —
            from online doctor consultations to fast e-pharmacy delivery.
            Take control of your health today.
          </p>
          <a href="/signup" style={{ textDecoration: 'none' }}>
            <button style={{
              background: '#2196f3',
              color: 'white',
              padding: '10px 20px',
              fontSize: '0.9em',
              border: 'none',
              borderRadius: '30px',
              cursor: 'pointer',
              transition: 'all 0.4s ease'
            }}>Get Started</button>
          </a>
        </div>
        <img src="/medium-shot-health-worker-with-mask.jpg" alt="Health Worker" className="hero-image" style={{
          width: '450px',
          animation: 'float 4s ease-in-out infinite'
        }} />
      </section>

      {/* Services Section */}
      <section className="services" style={{
        padding: '100px 80px',
        background: '#f9fbfd',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2.5em',
          color: '#1e88e5',
          marginBottom: '50px',
          animation: 'fadeUp 1s ease forwards'
        }}>Our Integrated Services</h2>
        <div className="service-cards" style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '40px'
        }}>
          <div className="card" style={{
            background: 'white',
            width: '180px',
            padding: '15px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.4s ease',
            animation: 'fadeUp 1.5s ease'
          }}>
            <h3 style={{ color: '#1e88e5', marginBottom: '10px' }}>💊 E-Pharmacy</h3>
            <p style={{ color: '#555', fontSize: '0.95em' }}>Order drugs online and have them delivered to your doorstep safely and quickly.</p>
          </div>
          <div className="card" style={{
            background: 'white',
            width: '180px',
            padding: '15px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.4s ease',
            animation: 'fadeUp 1.5s ease'
          }}>
            <h3 style={{ color: '#1e88e5', marginBottom: '10px' }}>👨‍⚕️ Doctor Consultation</h3>
            <p style={{ color: '#555', fontSize: '0.95em' }}>Connect with certified doctors via chat, voice, or video from the comfort of your home.</p>
          </div>
          <div className="card" style={{
            background: 'white',
            width: '180px',
            padding: '15px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.4s ease',
            animation: 'fadeUp 1.5s ease'
          }}>
            <h3 style={{ color: '#1e88e5', marginBottom: '10px' }}>📈 Health Monitoring</h3>
            <p style={{ color: '#555', fontSize: '0.95em' }}>Track your vitals and receive personalized insights for better health management.</p>
          </div>
          <div className="card" style={{
            background: 'white',
            width: '180px',
            padding: '15px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.4s ease',
            animation: 'fadeUp 1.5s ease'
          }}>
            <h3 style={{ color: '#1e88e5', marginBottom: '10px' }}>🏥 Hospital Booking</h3>
            <p style={{ color: '#555', fontSize: '0.95em' }}>Book appointments with top hospitals and specialists at your convenience.</p>
          </div>
        </div>
      </section>
      </main>


      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateX(-80px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          @keyframes float {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-15px);
            }
          }
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          header:hover {
            background: rgba(255, 255, 255, 0.95) !important;
          }
          nav a:hover {
            color: #2196f3 !important;
          }
          .hero-content button:hover {
            background: #1976d2 !important;
            transform: scale(1.05) !important;
          }
          .card:hover {
            transform: translateY(-10px) !important;
            box-shadow: 0 12px 30px rgba(33, 150, 243, 0.2) !important;
          }
        `}
      </style>
    </div>
  );
};

export default HomeScreen;
