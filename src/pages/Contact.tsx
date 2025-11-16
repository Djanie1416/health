import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Contact form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <div style={{
        padding: '3rem 2rem',
        backgroundColor: 'var(--bg-light)',
        flex: 1
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: 'var(--text-dark)',
            textAlign: 'center'
          }}>Contact Us</h1>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--text-light)',
            marginBottom: '3rem',
            textAlign: 'center'
          }}>
            Get in touch with us. We're here to help with any questions or concerns.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'start'
          }}>
            <div>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '600',
                marginBottom: '1.5rem',
                color: 'var(--text-dark)'
              }}>Get In Touch</h2>

              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>📍 Address</h3>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.6'
                }}>
                  123 Health Street<br />
                  Medical District<br />
                  Accra, Ghana
                </p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>📞 Phone</h3>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.6'
                }}>
                  +233 123 456 789<br />
                  +233 987 654 321
                </p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>✉️ Email</h3>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.6'
                }}>
                  info@dnhealth.com<br />
                  support@dnhealth.com
                </p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>🕒 Hours</h3>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.6'
                }}>
                  Monday - Friday: 8:00 AM - 8:00 PM<br />
                  Saturday: 9:00 AM - 5:00 PM<br />
                  Sunday: Emergency Only
                </p>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>📱 Social Media</h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}>
                  <a href="https://facebook.com/dnhealth" style={{
                    color: 'var(--primary-green)',
                    textDecoration: 'none',
                    fontWeight: '500'
                  }}>
                    📘 Facebook: @dnhealth
                  </a>
                  <a href="https://twitter.com/dnhealth" style={{
                    color: 'var(--primary-green)',
                    textDecoration: 'none',
                    fontWeight: '500'
                  }}>
                    🐦 Twitter: @dnhealth
                  </a>
                  <a href="https://instagram.com/dnhealth" style={{
                    color: 'var(--primary-green)',
                    textDecoration: 'none',
                    fontWeight: '500'
                  }}>
                    📷 Instagram: @dnhealth
                  </a>
                  <a href="https://linkedin.com/company/dnhealth" style={{
                    color: 'var(--primary-green)',
                    textDecoration: 'none',
                    fontWeight: '500'
                  }}>
                    💼 LinkedIn: @dnhealth
                  </a>
                </div>
              </div>
            </div>

            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '1.5rem',
                color: 'var(--text-dark)'
              }}>Send us a Message</h2>

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: 'var(--text-dark)',
                    fontWeight: '500'
                  }}>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '0.5rem',
                      fontSize: '1rem'
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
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
                    required
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: 'var(--text-dark)',
                    fontWeight: '500'
                  }}>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '0.5rem',
                      fontSize: '1rem'
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: 'var(--text-dark)',
                    fontWeight: '500'
                  }}>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '0.5rem',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    backgroundColor: 'var(--primary-green)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Contact;
