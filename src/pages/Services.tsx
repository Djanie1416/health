import React from 'react';
import Navbar from '../components/Navbar';

const Services: React.FC = () => {
  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <div style={{
        padding: '3rem 2rem',
        backgroundColor: 'var(--bg-light)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: 'var(--text-dark)'
          }}>Our Modern Services</h1>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--text-light)',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem'
          }}>
            Discover comprehensive healthcare solutions powered by cutting-edge technology and personalized care.
          </p>

          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '2rem'
          }}>
            <div className="card" style={{
              padding: '2rem',
              textAlign: 'center',
              borderRadius: '1rem',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              minWidth: '200px'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🩺</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: 'var(--text-dark)'
              }}>Smart Healthcare</h3>
            </div>

            <div className="card" style={{
              padding: '2rem',
              textAlign: 'center',
              borderRadius: '1rem',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              minWidth: '200px'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧘‍♀️</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: 'var(--text-dark)'
              }}>Wellness</h3>
            </div>

            <div className="card" style={{
              padding: '2rem',
              textAlign: 'center',
              borderRadius: '1rem',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              minWidth: '200px'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧬</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: 'var(--text-dark)'
              }}>Preventive Health</h3>
            </div>

            <div className="card" style={{
              padding: '2rem',
              textAlign: 'center',
              borderRadius: '1rem',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              minWidth: '200px'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧑‍🤝‍🧑</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: 'var(--text-dark)'
              }}>Community</h3>
            </div>

            <div className="card" style={{
              padding: '2rem',
              textAlign: 'center',
              borderRadius: '1rem',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              minWidth: '200px'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛡️</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: 'var(--text-dark)'
              }}>Health Insurance</h3>
            </div>

            <div className="card" style={{
              padding: '2rem',
              textAlign: 'center',
              borderRadius: '1rem',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              minWidth: '200px'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: 'var(--text-dark)'
              }}>AI Innovation</h3>
            </div>
          </div>

          <div className="card" style={{
            marginTop: '4rem',
            padding: '2rem'
          }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: 'var(--text-dark)'
            }}>Ready to Transform Your Health Journey?</h2>
            <p style={{
              fontSize: '1rem',
              color: 'var(--text-light)',
              marginBottom: '2rem'
            }}>
              Join thousands of users who have improved their health with our comprehensive platform.
            </p>
            <button className="glow-button">Get Started Today</button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Services;
