import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { searchAll, getSearchSuggestions } from '../services/search';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHomeDropdownOpen, setIsHomeDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Search handlers
  const handleSearchChange = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim()) {
      setIsSearching(true);
      try {
        const results = await searchAll(query);
        setSearchResults(results);
        setIsSearchDropdownOpen(true);
      } catch (error) {
        console.error('Search error:', error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    } else {
      setSearchResults([]);
      setIsSearchDropdownOpen(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim() && searchResults.length > 0) {
      navigate(searchResults[0].url);
      setIsSearchDropdownOpen(false);
      setSearchQuery('');
      setSearchResults([]);
    }
  };

  const handleResultClick = (result) => {
    navigate(result.url);
    setIsSearchDropdownOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleSearchFocus = () => {
    if (searchResults.length > 0) {
      setIsSearchDropdownOpen(true);
    }
  };

  const handleSearchBlur = () => {
    // Delay closing to allow clicks on results
    setTimeout(() => setIsSearchDropdownOpen(false), 200);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      backgroundColor: 'white',
      padding: '0.5rem 1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      transition: 'background-color 0.3s ease',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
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
        <div style={{ position: 'relative' }}>
          <Link to="/" style={{
            color: 'var(--text-dark)',
            textDecoration: 'none',
            fontWeight: '500',
            fontSize: '0.9rem',
            padding: '0.4rem 0.8rem',
            borderRadius: '6px',
            transition: 'background-color 0.2s',
            cursor: 'pointer'
          }} className="nav-link" onMouseEnter={() => setIsHomeDropdownOpen(true)} onMouseLeave={() => setIsHomeDropdownOpen(false)}>Home</Link>
          {isHomeDropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              backgroundColor: 'white',
              border: '1px solid #E2E8F0',
              borderRadius: '6px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              zIndex: 1001,
              minWidth: '150px'
            }} onMouseEnter={() => setIsHomeDropdownOpen(true)} onMouseLeave={() => setIsHomeDropdownOpen(false)}>
              <Link to="/outbreak-radar" style={{
                display: 'block',
                padding: '0.5rem 1rem',
                color: 'var(--text-dark)',
                textDecoration: 'none',
                fontSize: '0.8rem',
                borderRadius: '6px',
                transition: 'background-color 0.2s'
              }} onClick={() => setIsHomeDropdownOpen(false)}>Outbreak Radar</Link>
            </div>
          )}
        </div>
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

      {/* Search and Profile Icons */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <div style={{ position: 'relative' }}>
          <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center' }}>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search products, services..."
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              style={{
                padding: '0.5rem 2.5rem 0.5rem 1rem',
                border: '1px solid #E2E8F0',
                borderRadius: '20px',
                fontSize: '0.9rem',
                width: '200px',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
            />
            <button
              type="submit"
              style={{
                position: 'absolute',
                right: '0.5rem',
                background: 'none',
                border: 'none',
                color: 'var(--text-dark)',
                fontSize: '1rem',
                cursor: 'pointer',
                padding: '0.25rem'
              }}
              aria-label="Search"
            >
              {isSearching ? '⏳' : '🔍'}
            </button>
          </form>

          {/* Search Results Dropdown */}
          {isSearchDropdownOpen && searchResults.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              border: '1px solid #E2E8F0',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              zIndex: 1001,
              maxHeight: '300px',
              overflowY: 'auto'
            }}>
              {searchResults.map((result, index) => (
                <div
                  key={`${result.type}-${result.id}-${index}`}
                  onClick={() => handleResultClick(result)}
                  style={{
                    padding: '0.75rem 1rem',
                    cursor: 'pointer',
                    borderBottom: index < searchResults.length - 1 ? '1px solid #F1F5F9' : 'none',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#F8FAFC'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                  <div style={{
                    fontWeight: '600',
                    fontSize: '0.9rem',
                    color: 'var(--text-dark)',
                    marginBottom: '0.25rem'
                  }}>
                    {result.title}
                  </div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: '#64748B',
                    marginBottom: '0.25rem'
                  }}>
                    {result.description}
                  </div>
                  <div style={{
                    fontSize: '0.7rem',
                    color: '#00BCD4',
                    textTransform: 'uppercase',
                    fontWeight: '500'
                  }}>
                    {result.category || result.type}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>


      </div>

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
          padding: '0.4rem 0.8rem',
          border: '1px solid var(--primary-green)',
          borderRadius: '6px',
          transition: 'background-color 0.2s',
          boxSizing: 'border-box'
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
          <Link to="/outbreak-radar" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s',
            marginLeft: '1rem',
            fontSize: '0.8rem'
          }} onClick={() => setIsMenuOpen(false)}>Outbreak Radar</Link>
          <Link to="/dashboard" style={{
            padding: '0.75rem 1rem',
            color: 'var(--text-dark)',
            textDecoration: 'none',
            borderRadius: '6px',
            transition: 'background-color 0.2s'
          }} onClick={() => setIsMenuOpen(false)}>Dashboard</Link>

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
