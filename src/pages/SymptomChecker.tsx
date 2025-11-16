import { useState } from 'react';
import Navbar from '../components/Navbar';

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleCheck = () => {
    // Mock AI suggestions based on input
    const mockSuggestions = [];
    if (symptoms.toLowerCase().includes('headache')) {
      mockSuggestions.push('Possible causes: Stress, dehydration, or migraine. Consider resting and hydrating.');
    }
    if (symptoms.toLowerCase().includes('fever')) {
      mockSuggestions.push('Possible causes: Infection or illness. Monitor temperature and consult a doctor if high.');
    }
    if (symptoms.toLowerCase().includes('cough')) {
      mockSuggestions.push('Possible causes: Cold, allergies, or respiratory issue. Stay hydrated and use cough syrup if needed.');
    }
    if (mockSuggestions.length === 0) {
      mockSuggestions.push('No specific suggestions. Please provide more details or consult a healthcare professional.');
    }
    mockSuggestions.push('Advice: If symptoms persist or worsen, see a doctor promptly.');

    // Save to localStorage for dashboard
    const healthData = JSON.parse(localStorage.getItem('healthData') || '{}');
    const newCheck = {
      id: Date.now(),
      symptoms: symptoms,
      result: mockSuggestions.join(' '),
      date: new Date().toLocaleDateString()
    };
    healthData.symptomChecks = healthData.symptomChecks || [];
    healthData.symptomChecks.push(newCheck);
    localStorage.setItem('healthData', JSON.stringify(healthData));

    setSuggestions(mockSuggestions);
  };

  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ padding: '20px' }}>
      <h1>Symptom Checker / AI Health Assistant</h1>
      <p>Enter your symptoms below for suggestions:</p>
      <textarea
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        placeholder="Describe your symptoms (e.g., headache, fever, cough)"
        rows={4}
        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
      />
      <button onClick={handleCheck} style={{ padding: '10px 20px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '50px' }}>
        Check Symptoms
      </button>
      {suggestions.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3>Suggestions:</h3>
          <ul>
            {suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>
        </div>
      )}
      </div>
    </div>
  );
};

export default SymptomChecker;
