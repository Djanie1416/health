import React from 'react';

const About: React.FC = () => {
  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <div style={{
        padding: '3rem 2rem',
        backgroundColor: 'var(--bg-light)',
        flex: 1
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
          }}>About DNHEALTH</h1>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--text-light)',
            marginBottom: '3rem',
            maxWidth: '600px',
            margin: '0 auto 3rem'
          }}>
            Learn more about our mission to revolutionize healthcare through technology and compassionate care.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem'
          }}>
            <div style={{
              padding: '2rem',
              backgroundColor: 'white',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-dark)'
              }}>Our Mission</h2>
              <p style={{
                color: 'var(--text-light)',
                lineHeight: '1.6'
              }}>
                To provide accessible, affordable, and high-quality healthcare solutions to everyone, everywhere, using cutting-edge technology and personalized care.
              </p>
            </div>

            <div style={{
              padding: '2rem',
              backgroundColor: 'white',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-dark)'
              }}>Our Vision</h2>
              <p style={{
                color: 'var(--text-light)',
                lineHeight: '1.6'
              }}>
                A world where healthcare is no longer a privilege but a fundamental right, accessible to all through innovative digital solutions.
              </p>
            </div>

            <div style={{
              padding: '2rem',
              backgroundColor: 'white',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-dark)'
              }}>Our Values</h2>
              <p style={{
                color: 'var(--text-light)',
                lineHeight: '1.6'
              }}>
                Compassion, innovation, accessibility, and excellence drive everything we do. We believe in putting patients first and leveraging technology for better outcomes.
              </p>
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            marginBottom: '3rem'
          }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: 'var(--text-dark)'
            }}>Our Story</h2>
            <p style={{
              color: 'var(--text-light)',
              lineHeight: '1.6',
              marginBottom: '1.5rem'
            }}>
              Founded in 2023, DNHEALTH emerged from a simple yet powerful idea: healthcare should be as easy as ordering food online. Our founders, a team of healthcare professionals and tech innovators, recognized the gaps in traditional healthcare delivery and set out to bridge them.
            </p>
            <p style={{
              color: 'var(--text-light)',
              lineHeight: '1.6'
            }}>
              Today, we serve thousands of patients across the country, providing seamless access to doctors, medications, and health monitoring tools. Our platform combines the expertise of certified medical professionals with the convenience of modern technology.
            </p>
          </div>

          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '2rem',
              color: 'var(--text-dark)'
            }}>Our Team</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem'
            }}>
              <div style={{
                textAlign: 'center',
                padding: '1.5rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem'
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem'
                }}>👨‍⚕️</div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>Dr. Sarah Johnson</h3>
                <p style={{
                  color: 'var(--primary-green)',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>Chief Medical Officer</p>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.5',
                  fontSize: '0.9rem'
                }}>
                  Board-certified physician with 15+ years of experience in telemedicine and digital health solutions.
                </p>
              </div>

              <div style={{
                textAlign: 'center',
                padding: '1.5rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem'
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem'
                }}>👨‍💻</div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>Michael Chen</h3>
                <p style={{
                  color: 'var(--primary-green)',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>Chief Technology Officer</p>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.5',
                  fontSize: '0.9rem'
                }}>
                  Tech innovator specializing in healthcare software development and AI-driven medical solutions.
                </p>
              </div>

              <div style={{
                textAlign: 'center',
                padding: '1.5rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem'
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem'
                }}>👩‍💼</div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>Emily Davis</h3>
                <p style={{
                  color: 'var(--primary-green)',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>Chief Executive Officer</p>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.5',
                  fontSize: '0.9rem'
                }}>
                  Healthcare executive with a passion for improving patient outcomes through innovative technology.
                </p>
              </div>

              <div style={{
                textAlign: 'center',
                padding: '1.5rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem'
              }}>
                <div style={{
                  fontSize: '3rem',
                  marginBottom: '1rem'
                }}>👨‍🔬</div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>Dr. Robert Thompson</h3>
                <p style={{
                  color: 'var(--primary-green)',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>Head of Research & Development</p>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.5',
                  fontSize: '0.9rem'
                }}>
                  Leading research initiatives in AI-powered diagnostics and personalized medicine approaches.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default About;
