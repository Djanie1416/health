import React, { useState } from 'react';
import Navbar from '../components/Navbar';

const Login = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { name, email, password });
    setFadeOut(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      setFadeOut(false);
    }, 600);
  };

  const handleLogout = () => {
    setFadeOut(true);
    setTimeout(() => {
      setIsLoggedIn(false);
      setFadeOut(false);
      setName('');
      setEmail('');
      setPassword('');
    }, 600);
  };

  return (
    <div className="App" style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: '"Poppins", sans-serif', background: 'transparent', overflow: 'hidden' }}>
      <div style={{
        background: 'white',
        width: '420px',
        borderRadius: '20px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        padding: '40px',
        transition: 'all 1s ease',
        position: 'relative',
        opacity: 1,
        transform: 'scale(1)'
      }}>
        {!isLoggedIn ? (
          <div style={fadeOut ? { animation: 'fadeOut 0.8s ease forwards' } : { animation: 'fadeIn 2s ease-in-out forwards' }}>
            <h2 style={{
              textAlign: 'center',
              color: '#1e88e5',
              fontSize: '2em',
              marginBottom: '20px'
            }}>Login to DNHEALTH</h2>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  color: '#333',
                  fontWeight: '500',
                  marginBottom: '5px'
                }}>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ccc',
                    borderRadius: '10px',
                    fontSize: '1em',
                    transition: '0.3s'
                  }}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  color: '#333',
                  fontWeight: '500',
                  marginBottom: '5px'
                }}>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ccc',
                    borderRadius: '10px',
                    fontSize: '1em',
                    transition: '0.3s'
                  }}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  color: '#333',
                  fontWeight: '500',
                  marginBottom: '5px'
                }}>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ccc',
                    borderRadius: '10px',
                    fontSize: '1em',
                    transition: '0.3s'
                  }}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  background: '#1e88e5',
                  border: 'none',
                  color: 'white',
                  padding: '12px',
                  borderRadius: '25px',
                  fontSize: '1em',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Login
              </button>
            </form>
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            animation: 'fadeIn 0.8s ease forwards',
            ...(fadeOut ? { animation: 'fadeOut 0.8s ease forwards' } : {})
          }}>
            <img
              src="https://randomuser.me/api/portraits/men/44.jpg"
              alt="Profile Picture"
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                border: '4px solid #1e88e5',
                marginBottom: '15px'
              }}
            />
            <h3 style={{
              color: '#1e88e5',
              marginBottom: '5px'
            }}>Darlington Lamptey</h3>
            <p style={{
              color: '#555',
              fontSize: '0.95em',
              marginBottom: '8px'
            }}><strong>Email:</strong> <span>user@dnhealth.com</span></p>
            <p style={{
              color: '#555',
              fontSize: '0.95em',
              marginBottom: '8px'
            }}><strong>Membership:</strong> Premium</p>
            <p style={{
              color: '#555',
              fontSize: '0.95em',
              marginBottom: '8px'
            }}><strong>Status:</strong> Active</p>
            <button
              onClick={handleLogout}
              style={{
                background: '#e53935',
                border: 'none',
                color: 'white',
                padding: '12px',
                borderRadius: '25px',
                fontSize: '1em',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                marginTop: '15px'
              }}
            >
              Logout
            </button>
          </div>
        )}

        <div style={{
          position: 'absolute',
          bottom: '10px',
          width: '100%',
          textAlign: 'center',
          color: '#777',
          fontSize: '0.85em'
        }}>
          © 2025 DNHEALTH | Health for Everyone 💙
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeOut {
          from { opacity: 1; transform: translateY(0); }
          to { opacity: 0; transform: translateY(30px); }
        }

        input:focus {
          border-color: #1e88e5;
          box-shadow: 0 0 6px rgba(30, 136, 229, 0.4);
        }

        button:hover {
          background: #1565c0;
          transform: scale(1.03);
        }

        .logout-btn:hover {
          background: #b71c1c;
        }
      `}</style>
      </main>

    </div>
  );
};

export default Login;

