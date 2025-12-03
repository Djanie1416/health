import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

interface LabTest {
  id: number;
  testName: string;
  status: 'pending' | 'in_progress' | 'completed';
  dateBooked: string;
  dateCompleted?: string;
  results?: string;
  technician?: string;
  urgent?: boolean;
}

interface UserData {
  age: number;
  vitals: {
    bloodPressure: { systolic: number; diastolic: number };
    heartRate: number;
    weight: number;
    height: number;
  };
  lifestyle: {
    exerciseFrequency: number; // days per week
    smoking: boolean;
    alcoholConsumption: number; // drinks per week
    dietQuality: number; // 1-10 scale
  };
  symptoms: string[];
  medicalHistory: string[];
  labTests: LabTest[];
}

const mockUserData: UserData = {
  age: 35,
  vitals: {
    bloodPressure: { systolic: 130, diastolic: 85 },
    heartRate: 75,
    weight: 70, // kg
    height: 170, // cm
  },
  lifestyle: {
    exerciseFrequency: 3,
    smoking: false,
    alcoholConsumption: 2,
    dietQuality: 7,
  },
  symptoms: ['Occasional headaches', 'Fatigue'],
  medicalHistory: ['Hypertension diagnosis 2 years ago', 'Appendectomy at age 25'],
  labTests: [
    {
      id: 1,
      testName: 'Blood Test',
      status: 'completed',
      dateBooked: '2023-10-01',
      dateCompleted: '2023-10-03',
      results: 'Normal',
      technician: 'Dr. Smith',
      urgent: false,
    },
    {
      id: 2,
      testName: 'Urine Test',
      status: 'in_progress',
      dateBooked: '2023-10-05',
      technician: 'Dr. Johnson',
      urgent: true,
    },
  ],
};

interface MockDataContextType {
  userData: UserData;
}

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

export const useMockData = () => {
  const context = useContext(MockDataContext);
  if (!context) {
    throw new Error('useMockData must be used within a MockDataProvider');
  }
  return context;
};

interface MockDataProviderProps {
  children: ReactNode;
}

export const MockDataProvider: React.FC<MockDataProviderProps> = ({ children }) => {
  return (
    <MockDataContext.Provider value={{ userData: mockUserData }}>
      {children}
    </MockDataContext.Provider>
  );
};
