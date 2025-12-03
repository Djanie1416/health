import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Login = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [fadeOut, setFadeOut] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login attempt:', { name, email, password, role });
    // Simple role-based authentication (in a real app, this would be server-side)
    let authenticated = false;
    if (role === 'admin' && email === '1111' && password === '2222') {
      authenticated = true;
      setUserRole('admin');
    } else if (role === 'staff' && email === 'staff@dnhealth.com' && password === 'staff') {
      authenticated = true;
      setUserRole('staff');
    } else if (role === 'user' && email === 'user@dnhealth.com' && password === 'user') {
      authenticated = true;
      setUserRole('user');
    }

    if (authenticated) {
      localStorage.setItem('userRole', role);
      localStorage.setItem('isLoggedIn', 'true');
      setFadeOut(true);
      setTimeout(() => {
        setIsLoggedIn(true);
        setFadeOut(false);
        // Navigate to appropriate dashboard based on role
        if (role === 'admin') {
          navigate('/admin-dashboard');
        } else if (role === 'staff') {
          navigate('/lab-technician-dashboard');
        } else {
          navigate('/dashboard');
        }
      }, 600);
    } else {
      alert('Invalid credentials for the selected role');
    }
  };

  const handleLogout = () => {
    setFadeOut(true);
    setTimeout(() => {
      setIsLoggedIn(false);
      setUserRole('');
      setFadeOut(false);
      setName('');
      setEmail('');
      setPassword('');
      setRole('user');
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
              color: '#4caf50',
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
                }}>{role === 'admin' ? 'ID' : 'Email'}</label>
                <input
                  type={role === 'admin' ? 'text' : 'email'}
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
                  placeholder={role === 'admin' ? 'Enter your ID' : 'Enter your email'}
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

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  color: '#333',
                  fontWeight: '500',
                  marginBottom: '5px'
                }}>Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ccc',
                    borderRadius: '10px',
                    fontSize: '1em',
                    transition: '0.3s'
                  }}
                  required
                >
                  <option value="user">User</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  background: '#4caf50',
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
            {isAdmin ? (
              <>
                <img
                  src="https://randomuser.me/api/portraits/men/1.jpg"
                  alt="Admin Profile Picture"
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    border: '4px solid #ff9800',
                    marginBottom: '15px'
                  }}
                />
                <h3 style={{
                  color: '#ff9800',
                  marginBottom: '5px'
                }}>Admin</h3>
                <p style={{
                  color: '#555',
                  fontSize: '0.95em',
                  marginBottom: '8px'
                }}><strong>Email:</strong> <span>admin@dnhealth.com</span></p>
                <p style={{
                  color: '#555',
                  fontSize: '0.95em',
                  marginBottom: '8px'
                }}><strong>Role:</strong> Administrator</p>
                <p style={{
                  color: '#555',
                  fontSize: '0.95em',
                  marginBottom: '8px'
                }}><strong>Status:</strong> Active</p>
              </>
            ) : (
              <>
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
              </>
            )}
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

        input:focus, select:focus {
          border-color: #1e88e5;
          box-shadow: 0 0 6px rgba(30, 136, 229, 0.4);
        }

        button:hover {
          background: #388e3c;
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

