import React from 'react';

const HomeScreen: React.FC = () => {
  return (
    <div className="App" style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <main style={{ fontFamily: 'Roboto, sans-serif', background: 'transparent', overflowX: 'hidden' }}>
        {/* Hero Section */}
        <section className="hero" style={{
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 100px',
          background: 'transparent',
          overflow: 'hidden',
          position: 'relative'
        }}>
        <div className="hero-content" style={{
          maxWidth: '500px',
          animation: 'slideIn 1.5s ease'
        }}>
          <h1 style={{
            fontSize: '2.5em',
            color: '#00bcd4',
            marginBottom: '15px',
            fontFamily: 'Playfair Display, serif'
          }}>Your Health, Our Priority 💙</h1>
          <p style={{
            color: 'white',
            fontSize: '1em',
            marginBottom: '30px',
            lineHeight: '1.6',
            fontFamily: 'Roboto, sans-serif'
          }}>
            Healthcare That Fits Your Life
            Talk to a doctor, get your medicines delivered, and manage your health anytime
            easy, fast, and stress-free with DNHEALTH.
          </p>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <a href="/consult-doctor" style={{ textDecoration: 'none' }}>
              <button style={{
                background: '#00bcd4',
                color: 'white',
                padding: '12px 24px',
                fontSize: '0.7em',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: '500'
              }}>Book Consultation</button>
            </a>
            <a href="/e-pharmacy" style={{ textDecoration: 'none' }}>
              <button style={{
                background: '#e91e63',
                color: 'white',
                padding: '12px 24px',
                fontSize: '0.7em',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: '500'
              }}>Order Pharmacy</button>
            </a>
          </div>
        </div>
        <img src="/medium-shot-health-worker-with-mask.jpg" alt="Health Worker" className="hero-image" style={{
          width: '450px',
          animation: 'float 4s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '2em',
          color: 'white',
          cursor: 'pointer',
          animation: 'bounce 2s infinite'
        }} onClick={() => window.scrollBy(0, window.innerHeight)}>
          ↓ Explore More
        </div>
      </section>

      {/* Service Showcase */}
      <section className="service-showcase" style={{
        padding: '60px 40px',
        background: 'linear-gradient(135deg, #f3e5f5, #e1f5fe)',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2.5em',
          color: '#00bcd4',
          marginBottom: '20px',
          animation: 'fadeUp 1s ease forwards',
          fontFamily: 'Playfair Display, serif'
        }}>Our Services</h2>
        <p style={{
          fontSize: '1.1em',
          color: '#666',
          marginBottom: '40px',
          fontFamily: 'Roboto, sans-serif'
        }}>Experience healthcare innovation with our cutting-edge solutions</p>
        <div className="service-cards" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div className="card interactive-card" style={{
            background: 'white',
            padding: '20px 15px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.4s ease',
            animation: 'fadeUp 1.5s ease',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              fontSize: '2.5em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>📹</div>
            <h3 style={{
              color: '#00bcd4',
              marginBottom: '15px',
              fontSize: '1.2em',
              fontFamily: 'Roboto, sans-serif'
            }}>Video Consultation</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Roboto, sans-serif'
            }}>24/7 access to certified doctors via secure video calls. Get expert medical advice from home.</p>
            <div style={{
              position: 'absolute',
              bottom: '0',
              left: '0',
              width: '100%',
              height: '4px',
              background: 'linear-gradient(90deg, #00bcd4, #e91e63)',
              transform: 'scaleX(0)',
              transition: 'transform 0.3s ease'
            }}></div>
          </div>
          <div className="card interactive-card" style={{
            background: 'white',
            padding: '20px 15px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.4s ease',
            animation: 'fadeUp 1.7s ease',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              fontSize: '2.5em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>🚚</div>
            <h3 style={{
              color: '#e91e63',
              marginBottom: '15px',
              fontSize: '1.2em',
              fontFamily: 'Poppins, sans-serif'
            }}>Express Pharmacy</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Roboto, sans-serif'
            }}>30-minute delivery of authentic medications. Fast, reliable, and convenient pharmacy service.</p>
            <div style={{
              position: 'absolute',
              bottom: '0',
              left: '0',
              width: '100%',
              height: '4px',
              background: 'linear-gradient(90deg, #e91e63, #00bcd4)',
              transform: 'scaleX(0)',
              transition: 'transform 0.3s ease'
            }}></div>
          </div>
          <div className="card interactive-card" style={{
            background: 'white',
            padding: '20px 15px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.4s ease',
            animation: 'fadeUp 1.9s ease',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              fontSize: '2.5em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>📊</div>
            <h3 style={{
              color: '#00bcd4',
              marginBottom: '15px',
              fontSize: '1.2em',
              fontFamily: 'Roboto, sans-serif'
            }}>Health Records</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Roboto, sans-serif'
            }}>Secure digital health records accessible anytime. Track your medical history and share with doctors.</p>
            <div style={{
              position: 'absolute',
              bottom: '0',
              left: '0',
              width: '100%',
              height: '4px',
              background: 'linear-gradient(90deg, #00bcd4, #e91e63)',
              transform: 'scaleX(0)',
              transition: 'transform 0.3s ease'
            }}></div>
          </div>
          <div className="card interactive-card" style={{
            background: 'white',
            padding: '20px 15px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            transition: 'all 0.4s ease',
            animation: 'fadeUp 2.1s ease',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              fontSize: '2.5em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>🏥</div>
            <h3 style={{
              color: '#e91e63',
              marginBottom: '15px',
              fontSize: '1.2em',
              fontFamily: 'Poppins, sans-serif'
            }}>Hospital Network</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Poppins, sans-serif'
            }}>Connected network of accredited hospitals. Book appointments and access quality care nationwide.</p>
            <div style={{
              position: 'absolute',
              bottom: '0',
              left: '0',
              width: '100%',
              height: '4px',
              background: 'linear-gradient(90deg, #e91e63, #00bcd4)',
              transform: 'scaleX(0)',
              transition: 'transform 0.3s ease'
            }}></div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="problem-statement" style={{
        padding: '100px 80px',
        background: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2.5em',
          color: '#00bcd4',
          marginBottom: '20px',
          animation: 'fadeUp 1s ease forwards',
          fontFamily: 'Playfair Display, serif'
        }}>Healthcare Challenges in Ghana</h2>
        <p style={{
          fontSize: '1.1em',
          color: '#666',
          marginBottom: '60px',
          fontFamily: 'Roboto, sans-serif'
        }}>Addressing the critical healthcare access issues facing our communities</p>
        <div className="stats-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          maxWidth: '1000px',
          margin: '0 auto 60px'
        }}>
          <div className="stat" style={{
            background: 'linear-gradient(135deg, #fce4ec, #e0f7fa)',
            padding: '40px 30px',
            borderRadius: '20px',
            animation: 'fadeUp 1.3s ease'
          }}>
            <div style={{
              fontSize: '3em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>⏱️</div>
            <h3 style={{
              color: '#e91e63',
              marginBottom: '15px',
              fontSize: '2em',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 'bold'
            }}>8+ Hours</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Poppins, sans-serif'
            }}>Average wait time at public hospitals in Ghana</p>
          </div>
          <div className="stat" style={{
            background: 'linear-gradient(135deg, #e0f7fa, #fce4ec)',
            padding: '40px 30px',
            borderRadius: '20px',
            animation: 'fadeUp 1.5s ease'
          }}>
            <div style={{
              fontSize: '3em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>📍</div>
            <h3 style={{
              color: '#00bcd4',
              marginBottom: '15px',
              fontSize: '2em',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 'bold'
            }}>70%</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Poppins, sans-serif'
            }}>Of Ghanaians live more than 5km from a health facility</p>
          </div>
          <div className="stat" style={{
            background: 'linear-gradient(135deg, #fce4ec, #e0f7fa)',
            padding: '40px 30px',
            borderRadius: '20px',
            animation: 'fadeUp 1.7s ease'
          }}>
            <div style={{
              fontSize: '3em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>💊</div>
            <h3 style={{
              color: '#e91e63',
              marginBottom: '15px',
              fontSize: '2em',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 'bold'
            }}>40%</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Poppins, sans-serif'
            }}>Medicine stockouts in rural health facilities</p>
          </div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #00bcd4, #e91e63)',
          color: 'white',
          padding: '40px',
          borderRadius: '20px',
          maxWidth: '800px',
          margin: '0 auto',
          animation: 'fadeUp 1.9s ease'
        }}>
          <h3 style={{
            fontSize: '1.8em',
            marginBottom: '20px',
            fontFamily: 'Playfair Display, serif'
          }}>Our Solution</h3>
          <p style={{
            fontSize: '1.1em',
            lineHeight: '1.6',
            fontFamily: 'Roboto, sans-serif',
            opacity: '0.9'
          }}>
            DNHEALTH bridges the healthcare gap by bringing quality medical care directly to your home.
            Through our innovative telemedicine platform and express pharmacy delivery, we're making
            healthcare accessible, affordable, and convenient for every Ghanaian.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" style={{
        padding: '100px 80px',
        background: 'linear-gradient(135deg, #f3e5f5, #e1f5fe)',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2.5em',
          color: '#00bcd4',
          marginBottom: '20px',
          animation: 'fadeUp 1s ease forwards',
          fontFamily: 'Playfair Display, serif'
        }}>How It Works</h2>
        <p style={{
          fontSize: '1.1em',
          color: '#666',
          marginBottom: '80px',
          fontFamily: 'Roboto, sans-serif'
        }}>Simple steps to better healthcare</p>
        <div className="steps" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '60px',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <div className="step" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            animation: 'fadeUp 1.3s ease'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00bcd4, #e91e63)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2em',
              marginBottom: '20px',
              color: 'white',
              fontWeight: 'bold'
            }}>1</div>
            <h3 style={{
              color: '#00bcd4',
              marginBottom: '15px',
              fontSize: '1.3em',
              fontFamily: 'Poppins, sans-serif'
            }}>Book Appointment</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              maxWidth: '250px',
              fontFamily: 'Poppins, sans-serif'
            }}>Choose your preferred doctor and schedule a consultation at your convenience.</p>
          </div>
          <div style={{
            fontSize: '2em',
            color: '#ddd',
            animation: 'fadeUp 1.5s ease'
          }}>→</div>
          <div className="step" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            animation: 'fadeUp 1.7s ease'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #e91e63, #00bcd4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2em',
              marginBottom: '20px',
              color: 'white',
              fontWeight: 'bold'
            }}>2</div>
            <h3 style={{
              color: '#e91e63',
              marginBottom: '15px',
              fontSize: '1.3em',
              fontFamily: 'Poppins, sans-serif'
            }}>Consult & Get Prescription</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              maxWidth: '250px',
              fontFamily: 'Poppins, sans-serif'
            }}>Have a secure video consultation and receive your digital prescription instantly.</p>
          </div>
          <div style={{
            fontSize: '2em',
            color: '#ddd',
            animation: 'fadeUp 1.9s ease'
          }}>→</div>
          <div className="step" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            animation: 'fadeUp 2.1s ease'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00bcd4, #e91e63)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2em',
              marginBottom: '20px',
              color: 'white',
              fontWeight: 'bold'
            }}>3</div>
            <h3 style={{
              color: '#00bcd4',
              marginBottom: '15px',
              fontSize: '1.3em',
              fontFamily: 'Poppins, sans-serif'
            }}>Receive Medication</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              maxWidth: '250px',
              fontFamily: 'Poppins, sans-serif'
            }}>Get your medications delivered to your doorstep within 30 minutes.</p>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="testimonials" style={{
        padding: '100px 80px',
        background: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2.5em',
          color: '#00bcd4',
          marginBottom: '20px',
          animation: 'fadeUp 1s ease forwards',
          fontFamily: 'Playfair Display, serif'
        }}>What Our Patients Say</h2>
        <p style={{
          fontSize: '1.1em',
          color: '#666',
          marginBottom: '60px',
          fontFamily: 'Roboto, sans-serif'
        }}>Real stories from satisfied patients</p>
        <div className="testimonial-cards" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div className="testimonial" style={{
            background: 'linear-gradient(135deg, #fce4ec, #e0f7fa)',
            padding: '40px 30px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            animation: 'fadeUp 1.3s ease',
            position: 'relative'
          }}>
            <div style={{
              fontSize: '4em',
              color: '#00bcd4',
              marginBottom: '20px',
              textAlign: 'center'
            }}>"</div>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              marginBottom: '20px',
              fontStyle: 'italic',
              fontFamily: 'Roboto, sans-serif'
            }}>DNHEALTH saved me hours of waiting at the hospital. The video consultation was seamless, and I got my prescription delivered in under 30 minutes!</p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00bcd4, #e91e63)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.2em',
                fontWeight: 'bold'
              }}>A</div>
              <div>
                <h4 style={{
                  color: '#00bcd4',
                  margin: '0',
                  fontFamily: 'Roboto, sans-serif'
                }}>Amelia Johnson</h4>
                <p style={{
                  color: '#666',
                  margin: '0',
                  fontSize: '0.9em',
                  fontFamily: 'Roboto, sans-serif'
                }}>Accra, Ghana</p>
              </div>
            </div>
          </div>
          <div className="testimonial" style={{
            background: 'linear-gradient(135deg, #e0f7fa, #fce4ec)',
            padding: '40px 30px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            animation: 'fadeUp 1.5s ease',
            position: 'relative'
          }}>
            <div style={{
              fontSize: '4em',
              color: '#e91e63',
              marginBottom: '20px',
              textAlign: 'center'
            }}>"</div>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              marginBottom: '20px',
              fontStyle: 'italic',
              fontFamily: 'Poppins, sans-serif'
            }}>The convenience is unmatched. I can now manage my chronic condition from home with regular virtual check-ups and instant medication delivery.</p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #e91e63, #00bcd4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.2em',
                fontWeight: 'bold'
              }}>K</div>
              <div>
                <h4 style={{
                  color: '#e91e63',
                  margin: '0',
                  fontFamily: 'Poppins, sans-serif'
                }}>Kwame Mensah</h4>
                <p style={{
                  color: '#666',
                  margin: '0',
                  fontSize: '0.9em',
                  fontFamily: 'Poppins, sans-serif'
                }}>Kumasi, Ghana</p>
              </div>
            </div>
          </div>
          <div className="testimonial" style={{
            background: 'linear-gradient(135deg, #fce4ec, #e0f7fa)',
            padding: '40px 30px',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
            animation: 'fadeUp 1.7s ease',
            position: 'relative'
          }}>
            <div style={{
              fontSize: '4em',
              color: '#00bcd4',
              marginBottom: '20px',
              textAlign: 'center'
            }}>"</div>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              marginBottom: '20px',
              fontStyle: 'italic',
              fontFamily: 'Poppins, sans-serif'
            }}>As a busy professional, DNHEALTH has been a lifesaver. Quick consultations and reliable pharmacy service mean I can focus on my work without health worries.</p>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00bcd4, #e91e63)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.2em',
                fontWeight: 'bold'
              }}>Z</div>
              <div>
                <h4 style={{
                  color: '#00bcd4',
                  margin: '0',
                  fontFamily: 'Poppins, sans-serif'
                }}>Zara Okafor</h4>
                <p style={{
                  color: '#666',
                  margin: '0',
                  fontSize: '0.9em',
                  fontFamily: 'Poppins, sans-serif'
                }}>Lagos, Nigeria</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="cta-banner" style={{
        padding: '100px 80px',
        background: 'linear-gradient(135deg, #00bcd4, #e91e63)',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          backgroundImage: 'url("/background.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: '0.1'
        }}></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{
            fontSize: '3em',
            marginBottom: '20px',
            animation: 'fadeUp 1s ease forwards',
            fontFamily: 'Playfair Display, serif'
          }}>Join 12,000+ Patients in Ghana</h2>
          <p style={{
            fontSize: '1.2em',
            marginBottom: '40px',
            fontFamily: 'Roboto, sans-serif',
            opacity: '0.9'
          }}>Connect with 150+ expert doctors and experience healthcare reimagined</p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            <a href="/signup" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'white',
                color: '#00bcd4',
                padding: '15px 30px',
                fontSize: '1em',
                border: 'none',
                borderRadius: '30px',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: '600'
              }}>Start Your Journey</button>
            </a>
            <a href="/about" style={{ textDecoration: 'none' }}>
              <button style={{
                background: 'transparent',
                color: 'white',
                padding: '15px 30px',
                fontSize: '1em',
                border: '2px solid white',
                borderRadius: '30px',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
                fontFamily: 'Poppins, sans-serif',
                fontWeight: '600'
              }}>Learn More</button>
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio" style={{
        padding: '100px 80px',
        background: 'white',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2.5em',
          color: '#00bcd4',
          marginBottom: '20px',
          animation: 'fadeUp 1s ease forwards',
          fontFamily: 'Playfair Display, serif'
        }}>Our Technology Platform</h2>
        <p style={{
          fontSize: '1.1em',
          color: '#666',
          marginBottom: '60px',
          fontFamily: 'Roboto, sans-serif'
        }}>Cutting-edge solutions powering healthcare innovation</p>
        <div className="portfolio-items" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '40px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div className="portfolio-item" style={{
            background: 'linear-gradient(135deg, #e0f7fa, #fce4ec)',
            padding: '40px 30px',
            borderRadius: '20px',
            animation: 'fadeUp 1.3s ease',
            textAlign: 'left'
          }}>
            <div style={{
              fontSize: '3em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>📱</div>
            <h3 style={{
              color: '#00bcd4',
              marginBottom: '15px',
              fontSize: '1.4em',
              fontFamily: 'Poppins, sans-serif'
            }}>Telemedicine Platform</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Poppins, sans-serif'
            }}>Secure video consultations with end-to-end encryption, real-time chat, and integrated prescription management.</p>
          </div>
          <div className="portfolio-item" style={{
            background: 'linear-gradient(135deg, #fce4ec, #e0f7fa)',
            padding: '40px 30px',
            borderRadius: '20px',
            animation: 'fadeUp 1.5s ease',
            textAlign: 'left'
          }}>
            <div style={{
              fontSize: '3em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>🚚</div>
            <h3 style={{
              color: '#e91e63',
              marginBottom: '15px',
              fontSize: '1.4em',
              fontFamily: 'Poppins, sans-serif'
            }}>Pharmacy Network</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Poppins, sans-serif'
            }}>Nationwide delivery network with real-time tracking, temperature-controlled transport, and 30-minute delivery guarantee.</p>
          </div>
          <div className="portfolio-item" style={{
            background: 'linear-gradient(135deg, #e0f7fa, #fce4ec)',
            padding: '40px 30px',
            borderRadius: '20px',
            animation: 'fadeUp 1.7s ease',
            textAlign: 'left'
          }}>
            <div style={{
              fontSize: '3em',
              marginBottom: '20px',
              textAlign: 'center'
            }}>📊</div>
            <h3 style={{
              color: '#00bcd4',
              marginBottom: '15px',
              fontSize: '1.4em',
              fontFamily: 'Poppins, sans-serif'
            }}>Health Records System</h3>
            <p style={{
              color: '#555',
              lineHeight: '1.6',
              fontFamily: 'Poppins, sans-serif'
            }}>Blockchain-secured digital health records with AI-powered insights, predictive analytics, and seamless doctor sharing.</p>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
};

export default HomeScreen;
