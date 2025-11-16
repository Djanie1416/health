import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'white',
      padding: '2rem 2rem 1rem',
      borderTop: '1px solid #E2E8F0',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '1.25rem',
          fontWeight: '700',
          color: 'var(--primary-green)'
        }}>
          🏥 DNHEALTH
        </div>
        <div style={{
          display: 'flex',
          gap: '2rem',
          flexWrap: 'wrap'
        }}>
          <a href="#" style={{
            color: 'var(--text-light)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            transition: 'color 0.2s'
          }}>Privacy Policy</a>
          <a href="#" style={{
            color: 'var(--text-light)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            transition: 'color 0.2s'
          }}>Terms of Service</a>
          <a href="#" style={{
            color: 'var(--text-light)',
            textDecoration: 'none',
            fontSize: '0.9rem',
            transition: 'color 0.2s'
          }}>Contact Us</a>
        </div>
      </div>
      <div style={{
        textAlign: 'center',
        marginTop: '1rem',
        paddingTop: '1rem',
        borderTop: '1px solid #E2E8F0',
        color: 'var(--text-light)',
        fontSize: '0.875rem'
      }}>
        <p>&copy; 2024 DNHEALTH. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
