import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter signup logic here
    alert(`Thank you for subscribing with ${email}!`);
    setEmail('');
  };

  return (
    <footer style={{
      backgroundColor: '#008080',
      padding: '3rem 2rem 1rem',
      borderTop: '1px solid #E2E8F0',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Footer Links Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Healthcare Without Barriers */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '0.5rem'
            }}>
              <img src="/logo.png" alt="HealthConnect Logo" style={{
                width: '40px',
                height: '40px',
                marginRight: '0.5rem'
              }} />
              <h3 style={{
                color: '#00bcd4',
                fontSize: '1.1rem',
                fontWeight: '600',
                margin: 0
              }}>Healthcare</h3>
            </div>
            <p style={{
              color: 'white',
              fontSize: '0.9rem',
              lineHeight: '1.6',
              marginBottom: '1rem'
            }}>
              Without Barriers
            </p>
            {/* Newsletter Signup */}
            <form onSubmit={handleNewsletterSubmit} style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'row',
              gap: '0.5rem',
              alignItems: 'center'
            }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                style={{
                  flex: 1,
                  padding: '0.5rem',
                  border: '1px solid #E2E8F0',
                  borderRadius: '25px',
                  backgroundColor: '#008080',
                  color: 'white',
                  fontSize: '0.9rem',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  zIndex: 2,
                  position: 'relative'
                }}
              />
              <button type="submit" style={{
                backgroundColor: '#00bcd4',
                color: 'white',
                border: 'none',
                padding: '0.5rem',
                borderRadius: '25px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '500',
                transition: 'background-color 0.2s',
                boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                zIndex: 1,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C10.896 2 10 2.896 10 4V5.172C7.209 5.716 5 8.129 5 11V17L3 19V20H21V19L19 17V11C19 8.129 16.791 5.716 14 5.172V4C14 2.896 13.104 2 12 2ZM12 4C12.552 4 13 4.448 13 5V6H11V5C11 4.448 11.448 4 12 4ZM10 8H14C14.552 8 15 8.448 15 9S14.552 10 14 10H10C9.448 10 9 9.552 9 9S9.448 8 10 8ZM7 11H17V17H7V11Z"/>
                </svg>
              </button>
            </form>
            <p style={{
              color: 'white',
              fontSize: '0.8rem',
              marginTop: '0.5rem',
              marginBottom: 0
            }}>
              Subscribe for health tips and updates
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 style={{
              color: '#00bcd4',
              fontSize: '1.1rem',
              fontWeight: '600',
              marginBottom: '1rem'
            }}>Services</h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s'
                }}>Consultation</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s'
                }}>Pharmacy</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s'
                }}>Lab Tests</a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 style={{
              color: '#00bcd4',
              fontSize: '1.1rem',
              fontWeight: '600',
              marginBottom: '1rem'
            }}>Support</h3>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s'
                }}>Help Center</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s'
                }}>Contact</a>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <a href="#" style={{
                  color: 'white',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'color 0.2s'
                }}>FAQs</a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div style={{
            display: 'flex',
            gap: '3rem'
          }}>
            <div>
              <h3 style={{
                color: '#00bcd4',
                fontSize: '1.1rem',
                fontWeight: '600',
                marginBottom: '1rem'
              }}>Company</h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.2s'
                  }}>About</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.2s'
                  }}>Careers</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.2s'
                  }}>Press</a>
                </li>
              </ul>
            </div>
            <div>
              <h3 style={{
                color: '#00bcd4',
                fontSize: '1.1rem',
                fontWeight: '600',
                marginBottom: '1rem'
              }}>Legal</h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.2s'
                  }}>Privacy</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.2s'
                  }}>Terms</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    transition: 'color 0.2s'
                  }}>Licenses</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <a href="#" style={{
            color: '#1877F2',
            fontSize: '1.5rem',
            textDecoration: 'none',
            transition: 'color 0.2s'
          }} aria-label="Facebook">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" style={{
            color: '#1DA1F2',
            fontSize: '1.5rem',
            textDecoration: 'none',
            transition: 'color 0.2s'
          }} aria-label="Twitter">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
          <a href="#" style={{
            color: '#0077B5',
            fontSize: '1.5rem',
            textDecoration: 'none',
            transition: 'color 0.2s'
          }} aria-label="LinkedIn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          <a href="#" style={{
            color: '#E4405F',
            fontSize: '1.5rem',
            textDecoration: 'none',
            transition: 'color 0.2s'
          }} aria-label="Instagram">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <div style={{
          textAlign: 'center',
          paddingTop: '1rem',
          borderTop: '1px solid #E2E8F0'
        }}>
          <p style={{
            color: 'white',
            fontSize: '0.875rem',
            margin: 0
          }}>
            © 2025 HealthConnect. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
