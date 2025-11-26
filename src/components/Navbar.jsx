import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header style={{
      backgroundColor: 'white',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      <Link to="/" style={{
        fontSize: '1rem',
        fontWeight: '700',
        color: '#28a745',
        textDecoration: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '0.3rem'
      }}>
        <img src="/logo.png" alt="DNHEALTH Logo" style={{ height: '50px', width: 'auto' }} />
        DNHEALTH
      </Link>

      {/* Desktop Navigation */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
      }} className="desktop-nav">
        <Link to="/" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '500',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">Home</Link>
        <Link to="/digital-twin" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '500',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">Digital Twin</Link>
        <Link to="/consult-doctor" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '500',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">Consult Doctor</Link>
        <Link to="/e-pharmacy" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '500',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">E-Pharmacy</Link>
        <Link to="/services" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '600',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">Services</Link>
        <Link to="/outbreak-radar" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '500',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">Outbreak Radar</Link>
        <Link to="/health-insurance" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '500',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">Health Insurance</Link>
        <Link to="/about" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '500',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">About</Link>
        <Link to="/contact" style={{
          color: 'var(--text-dark)',
          textDecoration: 'none',
          fontWeight: '500',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="nav-link">Contact</Link>
      </nav>

      {/* Auth Buttons */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }} className="auth-buttons">
        <Link to="/login" style={{
          backgroundColor: 'var(--primary-green)',
          color: 'white',
          textDecoration: 'none',
          fontWeight: '600',
          fontSize: '0.9rem',
          padding: '0.4rem 0.8rem',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="auth-btn">Login</Link>
        <Link to="/signup" style={{
          backgroundColor: 'transparent',
          color: 'var(--primary-green)',
          textDecoration: 'none',
          fontWeight: '600',
          fontSize: '0.9rem',
          padding: '0.4rem 0.6rem',
          border: '1px solid var(--primary-green)',
          borderRadius: '6px',
          transition: 'background-color 0.2s'
        }} className="auth-btn">Sign Up</Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          color: 'var(--text-dark)',
          fontSize: '1.5rem',
          cursor: 'pointer',
          padding: '0.5rem'
        }}
        className="mobile-menu-btn"
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          backgroundColor: 'white',
          borderTop: '1px solid #E2E8F0',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }} className="mobile-nav">
          <Link to="/" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/dashboard" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
          <Link to="/digital-twin" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px'
          }} onClick={() => setIsMenuOpen(false)}>Digital Twin</Link>
          <Link to="/consult-doctor" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>Consult Doctor</Link>
          <Link to="/e-pharmacy" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>E-Pharmacy</Link>
          <Link to="/services" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s',
            fontWeight: '600'
          }} onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link to="/outbreak-radar" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>Outbreak Radar</Link>
          <Link to="/health-insurance" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>Health Insurance</Link>
          <Link to="/about" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link to="/contact" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>Contact</Link>
        </nav>
      )}

      <style jsx>{`
        .nav-link:hover {
          background-color: #F1F5F9;
        }
        .auth-btn:hover {
          background-color: var(--primary-green);
          color: white;
        }
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .auth-buttons {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
        @media (min-width: 769px) {
          .mobile-nav {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
