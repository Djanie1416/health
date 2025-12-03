import React, { useState, useEffect } from 'react';

interface InsurancePlan {
  id: string;
  name: string;
  coverage: string;
  premium: string;
  benefits: string[];
  minimumDeductible: string;
}

interface DeductionAccount {
  balance: number;
  deductionAmount: number;
  nextDeductionDate: string;
  history: { date: string; amount: number; description: string }[];
}

interface AccountDetails {
  accountName: string;
  accountNumber: string;
  bankName: string;
  deductibleAmount: number;
}

const HealthInsurance: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [userInsurance, setUserInsurance] = useState<any>(null);
  const [deductionAccount, setDeductionAccount] = useState<DeductionAccount | null>(null);
  const [accountDetails, setAccountDetails] = useState<AccountDetails>({
    accountName: '',
    accountNumber: '',
    bankName: '',
    deductibleAmount: 0
  });
  const [showAccountForm, setShowAccountForm] = useState<boolean>(false);
  const [showChat, setShowChat] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<{ sender: string; message: string }[]>([
    { sender: 'agent', message: 'Hello! How can I help you with your health insurance today?' }
  ]);
  const [chatInput, setChatInput] = useState<string>('');

  const insurancePlans: InsurancePlan[] = [
    {
      id: 'basic',
      name: 'Basic Health Plan',
      coverage: 'Essential healthcare coverage',
      premium: '₵50/month',
      minimumDeductible: '₵100',
      benefits: [
        'Doctor consultations',
        'Basic medications',
        'Emergency care',
        'Preventive check-ups'
      ]
    },
    {
      id: 'standard',
      name: 'Standard Health Plan',
      coverage: 'Comprehensive healthcare coverage',
      premium: '₵150/month',
      minimumDeductible: '₵200',
      benefits: [
        'All Basic Plan benefits',
        'Specialist consultations',
        'Diagnostic tests',
        'Mental health support',
        'Dental care'
      ]
    },
    {
      id: 'premium',
      name: 'Premium Health Plan',
      coverage: 'Complete healthcare coverage',
      premium: '₵300/month',
      minimumDeductible: '₵500',
      benefits: [
        'All Standard Plan benefits',
        'Hospitalization coverage',
        'Surgery coverage',
        'Ambulance services',
        'International coverage'
      ]
    }
  ];

  useEffect(() => {
    const insuranceData = localStorage.getItem('userInsurance');
    if (insuranceData) {
      setUserInsurance(JSON.parse(insuranceData));
    }
    const deductionData = localStorage.getItem('deductionAccount');
    if (deductionData) {
      setDeductionAccount(JSON.parse(deductionData));
    }
  }, []);

  const handlePlanSelection = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handleEnroll = () => {
    if (selectedPlan) {
      // Check if account details are filled
      if (!accountDetails.accountName || !accountDetails.accountNumber || !accountDetails.bankName || accountDetails.deductibleAmount <= 0) {
        alert('Please fill in your account details and deductible amount before enrolling.');
        setShowAccountForm(true);
        return;
      }

      const plan = insurancePlans.find(p => p.id === selectedPlan);
      const enrollmentData = {
        planId: selectedPlan,
        planName: plan?.name,
        enrolledDate: new Date().toISOString(),
        status: 'active',
        accountDetails: accountDetails
      };
      localStorage.setItem('userInsurance', JSON.stringify(enrollmentData));
      setUserInsurance(enrollmentData);

      // Create deduction account
      const premiumAmount = parseFloat(plan!.premium.replace('₵', ''));
      const initialBalance = 0;
      const history = [{ date: new Date().toISOString(), amount: premiumAmount, description: 'Initial enrollment deduction' }];
      const nextDeductionDate = new Date();
      nextDeductionDate.setMonth(nextDeductionDate.getMonth() + 1);
      const account: DeductionAccount = {
        balance: initialBalance - premiumAmount,
        deductionAmount: premiumAmount,
        nextDeductionDate: nextDeductionDate.toISOString(),
        history
      };
      setDeductionAccount(account);
      localStorage.setItem('deductionAccount', JSON.stringify(account));
      localStorage.setItem('accountDetails', JSON.stringify(accountDetails));

      alert(`Successfully enrolled in ${plan?.name}!`);
    }
  };

  const handleClaim = () => {
    // Simulate claim process
    alert('Claim submitted successfully! You will receive confirmation within 24 hours.');
  };

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      const newMessage = { sender: 'user', message: chatInput };
      setChatMessages([...chatMessages, newMessage]);
      setChatInput('');

      // Simulate agent response
      setTimeout(() => {
        const responses = [
          "I understand your concern. Let me help you with that.",
          "That's a great question! Here's what you need to know:",
          "I'm here to assist you with your health insurance needs.",
          "Let me check that information for you.",
          "Thank you for your question. Here's the answer:"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        setChatMessages(prev => [...prev, { sender: 'agent', message: randomResponse }]);
      }, 1000);
    }
  };

  const handleSubmitEnrollment = () => {
    if (!selectedPlan) {
      alert('Please select a plan first.');
      return;
    }
    if (!accountDetails.accountName || !accountDetails.accountNumber || !accountDetails.bankName || accountDetails.deductibleAmount <= 0) {
      alert('Please fill in all account details before submitting.');
      return;
    }

    const plan = insurancePlans.find(p => p.id === selectedPlan);
    const enrollmentData = {
      planId: selectedPlan,
      planName: plan?.name,
      enrolledDate: new Date().toISOString(),
      status: 'active',
      accountDetails: accountDetails
    };
    localStorage.setItem('userInsurance', JSON.stringify(enrollmentData));
    setUserInsurance(enrollmentData);

    // Create deduction account
    const premiumAmount = parseFloat(plan!.premium.replace('₵', ''));
    const initialBalance = 0;
    const history = [{ date: new Date().toISOString(), amount: premiumAmount, description: 'Initial enrollment deduction' }];
    const nextDeductionDate = new Date();
    nextDeductionDate.setMonth(nextDeductionDate.getMonth() + 1);
    const account: DeductionAccount = {
      balance: initialBalance - premiumAmount,
      deductionAmount: premiumAmount,
      nextDeductionDate: nextDeductionDate.toISOString(),
      history
    };
    setDeductionAccount(account);
    localStorage.setItem('deductionAccount', JSON.stringify(account));
    localStorage.setItem('accountDetails', JSON.stringify(accountDetails));

    alert(`Successfully enrolled in ${plan?.name}!`);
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
          }}>Health Insurance Integration</h1>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--text-light)',
            marginBottom: '3rem',
            textAlign: 'center'
          }}>
            Access healthcare with minimal out-of-pocket costs through our integrated insurance schemes.
          </p>

          {userInsurance ? (
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              marginBottom: '2rem'
            }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-dark)'
              }}>Your Current Insurance</h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginBottom: '2rem'
              }}>
                <div>
                  <strong>Plan:</strong> {userInsurance.planName}
                </div>
                <div>
                  <strong>Status:</strong> <span style={{ color: 'green' }}>{userInsurance.status}</span>
                </div>
                <div>
                  <strong>Enrolled:</strong> {new Date(userInsurance.enrolledDate).toLocaleDateString()}
                </div>
                {userInsurance.accountDetails && (
                  <div>
                    <strong>Account:</strong> {userInsurance.accountDetails.accountName} ({userInsurance.accountDetails.bankName})
                  </div>
                )}
              </div>
              <button
                onClick={handleClaim}
                style={{
                  backgroundColor: 'var(--primary-green)',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Submit Insurance Claim
              </button>
            </div>
          ) : null}

          {deductionAccount ? (
            <div style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              marginBottom: '2rem'
            }}>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-dark)'
              }}>Deduction Account</h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginBottom: '2rem'
              }}>
                <div>
                  <strong>Balance:</strong> ₵{deductionAccount.balance.toFixed(2)}
                </div>
                <div>
                  <strong>Monthly Deduction:</strong> ₵{deductionAccount.deductionAmount.toFixed(2)}
                </div>
                <div>
                  <strong>Next Deduction:</strong> {new Date(deductionAccount.nextDeductionDate).toLocaleDateString()}
                </div>
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '1rem',
                color: 'var(--text-dark)'
              }}>Deduction History</h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
              }}>
                {deductionAccount.history.map((entry, index) => (
                  <li key={index} style={{
                    padding: '0.5rem 0',
                    borderBottom: '1px solid #ddd'
                  }}>
                    <strong>{new Date(entry.date).toLocaleDateString()}:</strong> ₵{entry.amount.toFixed(2)} - {entry.description}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {!userInsurance ? (
            <>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem',
                marginBottom: '3rem'
              }}>
                {insurancePlans.map(plan => (
                  <div
                    key={plan.id}
                    style={{
                      backgroundColor: selectedPlan === plan.id ? '#e8f5e8' : 'white',
                      padding: '2rem',
                      borderRadius: '1rem',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                      border: selectedPlan === plan.id ? '2px solid var(--primary-green)' : '1px solid #ddd',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onClick={() => handlePlanSelection(plan.id)}
                  >
                    <h3 style={{
                      fontSize: '1.5rem',
                      fontWeight: '600',
                      marginBottom: '0.5rem',
                      color: 'var(--text-dark)'
                    }}>{plan.name}</h3>
                    <p style={{
                      color: 'var(--text-light)',
                      marginBottom: '1rem'
                    }}>{plan.coverage}</p>
                    <div style={{
                      fontSize: '1.25rem',
                      fontWeight: 'bold',
                      color: 'var(--primary-green)',
                      marginBottom: '1rem'
                    }}>{plan.premium}</div>
                    <div style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-light)',
                      marginBottom: '1rem'
                    }}>Minimum Deductible: {plan.minimumDeductible}</div>
                    <ul style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0
                    }}>
                      {plan.benefits.map((benefit, index) => (
                        <li key={index} style={{
                          fontSize: '0.9rem',
                          color: 'var(--text-light)',
                          marginBottom: '0.25rem'
                        }}>
                          ✓ {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {selectedPlan && (
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '1rem',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  marginBottom: '2rem'
                }}>
                  <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '600',
                    marginBottom: '1rem',
                    color: 'var(--text-dark)'
                  }}>Account Details</h2>
                  <p style={{
                    fontSize: '1rem',
                    color: 'var(--text-light)',
                    marginBottom: '2rem'
                  }}>
                    Please provide your account details for premium deductions.
                  </p>
                  <form onSubmit={(e) => { e.preventDefault(); handleSubmitEnrollment(); }}>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                      gap: '1rem',
                      marginBottom: '2rem'
                    }}>
                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '1rem',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: 'var(--text-dark)'
                        }}>Account Name</label>
                        <input
                          type="text"
                          value={accountDetails.accountName}
                          onChange={(e) => setAccountDetails({ ...accountDetails, accountName: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '0.5rem',
                            fontSize: '1rem'
                          }}
                          placeholder="Enter account name"
                          required
                        />
                      </div>
                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '1rem',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: 'var(--text-dark)'
                        }}>Account Number</label>
                        <input
                          type="text"
                          value={accountDetails.accountNumber}
                          onChange={(e) => setAccountDetails({ ...accountDetails, accountNumber: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '0.5rem',
                            fontSize: '1rem'
                          }}
                          placeholder="Enter account number"
                          required
                        />
                      </div>
                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '1rem',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: 'var(--text-dark)'
                        }}>Bank Name</label>
                        <input
                          type="text"
                          value={accountDetails.bankName}
                          onChange={(e) => setAccountDetails({ ...accountDetails, bankName: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '0.5rem',
                            fontSize: '1rem'
                          }}
                          placeholder="Enter bank name"
                          required
                        />
                      </div>
                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '1rem',
                          fontWeight: '600',
                          marginBottom: '0.5rem',
                          color: 'var(--text-dark)'
                        }}>Deductible Amount</label>
                        <input
                          type="number"
                          value={accountDetails.deductibleAmount}
                          onChange={(e) => setAccountDetails({ ...accountDetails, deductibleAmount: parseFloat(e.target.value) || 0 })}
                          style={{
                            width: '100%',
                            padding: '0.75rem',
                            border: '1px solid #ddd',
                            borderRadius: '0.5rem',
                            fontSize: '1rem'
                          }}
                          placeholder="Enter deductible amount"
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      style={{
                        backgroundColor: 'var(--primary-green)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        border: '2px solid #000',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        fontWeight: '600',
                        cursor: 'pointer'
                      }}
                    >
                      Submit Enrollment
                    </button>
                  </form>
                </div>
              )}

              {selectedPlan && (
                <div style={{
                  backgroundColor: 'white',
                  padding: '2rem',
                  borderRadius: '1rem',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                  textAlign: 'center'
                }}>
                  <h2 style={{
                    fontSize: '2rem',
                    fontWeight: '600',
                    marginBottom: '1rem',
                    color: 'var(--text-dark)'
                  }}>Ready to Enroll?</h2>
                  <p style={{
                    fontSize: '1rem',
                    color: 'var(--text-light)',
                    marginBottom: '2rem'
                  }}>
                    Get comprehensive healthcare coverage with minimal out-of-pocket expenses.
                  </p>
                  <button
                    onClick={handleEnroll}
                    style={{
                      backgroundColor: 'var(--primary-green)',
                      color: 'white',
                      padding: '1rem 2rem',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontSize: '1.25rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Enroll Now
                  </button>
                </div>
              )}
            </>
          ) : null}

          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '1rem',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            marginTop: '3rem'
          }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: 'var(--text-dark)'
            }}>How Insurance Integration Works</h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>Easy Enrollment</h3>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.6'
                }}>
                  Choose your plan and enroll instantly through our secure platform.
                </p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💰</div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>Minimal Deductibles</h3>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.6'
                }}>
                  Access healthcare services with low out-of-pocket costs.
                </p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚡</div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>Instant Claims</h3>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.6'
                }}>
                  Submit and process insurance claims directly through the app.
                </p>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  marginBottom: '0.5rem',
                  color: 'var(--text-dark)'
                }}>24/7 Support</h3>
                <p style={{
                  color: 'var(--text-light)',
                  lineHeight: '1.6'
                }}>
                  Chat with our insurance agents anytime for assistance.
                </p>
              </div>
            </div>
          </div>

          {/* Chat with Agent Button */}
          <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 1000
          }}>
            <button
              onClick={() => setShowChat(!showChat)}
              style={{
                backgroundColor: 'var(--primary-green)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '4rem',
                height: '4rem',
                fontSize: '1.5rem',
                cursor: 'pointer',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              💬
            </button>
          </div>

          {/* Chat Modal */}
          {showChat && (
            <div style={{
              position: 'fixed',
              bottom: '6rem',
              right: '2rem',
              width: '350px',
              height: '500px',
              backgroundColor: 'white',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{
                padding: '1rem',
                borderBottom: '1px solid #ddd',
                backgroundColor: 'var(--primary-green)',
                color: 'white',
                borderRadius: '1rem 1rem 0 0'
              }}>
                <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Chat with Insurance Agent</h3>
              </div>
              <div style={{
                flex: 1,
                padding: '1rem',
                overflowY: 'auto',
                backgroundColor: '#f9f9f9'
              }}>
                {chatMessages.map((msg, index) => (
                  <div key={index} style={{
                    marginBottom: '0.5rem',
                    textAlign: msg.sender === 'user' ? 'right' : 'left'
                  }}>
                    <div style={{
                      display: 'inline-block',
                      padding: '0.5rem 1rem',
                      borderRadius: '1rem',
                      backgroundColor: msg.sender === 'user' ? 'var(--primary-green)' : '#e0e0e0',
                      color: msg.sender === 'user' ? 'white' : 'black',
                      maxWidth: '80%'
                    }}>
                      {msg.message}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{
                padding: '1rem',
                borderTop: '1px solid #ddd',
                display: 'flex',
                gap: '0.5rem'
              }}>
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  style={{
                    flex: 1,
                    padding: '0.5rem',
                    border: '1px solid #ddd',
                    borderRadius: '0.5rem',
                    fontSize: '1rem'
                  }}
                />
                <button
                  onClick={handleSendMessage}
                  style={{
                    backgroundColor: 'var(--primary-green)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    padding: '0.5rem 1rem',
                    cursor: 'pointer'
                  }}
                >
                  Send
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default HealthInsurance;
