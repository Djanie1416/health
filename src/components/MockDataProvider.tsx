import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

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
