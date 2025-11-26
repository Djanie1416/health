import React from 'react';
import { Card, CardContent } from './ui/card';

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

interface RiskResults {
  hypertensionRisk: number; // 0-100
  diabetesRisk: number; // 0-100
  stressLevel: number; // 0-100
  organStrain: {
    heart: number; // 0-100
    lungs: number; // 0-100
    kidney: number; // 0-100
  };
}

const AIDigitalTwin: React.FC<{ userData: UserData }> = ({ userData }) => {
  const calculateRisks = (data: UserData): RiskResults => {
    // Simple risk calculation formulas (for demonstration)
    const hypertensionRisk = Math.min(100, Math.max(0,
      (data.age > 40 ? 20 : 0) +
      (data.vitals.bloodPressure.systolic > 140 ? 30 : 0) +
      (data.lifestyle.smoking ? 20 : 0) +
      (data.lifestyle.alcoholConsumption > 7 ? 15 : 0)
    ));

    const diabetesRisk = Math.min(100, Math.max(0,
      (data.age > 45 ? 25 : 0) +
      (data.vitals.weight / (data.vitals.height / 100) ** 2 > 25 ? 30 : 0) +
      (data.lifestyle.exerciseFrequency < 3 ? 20 : 0) +
      (data.lifestyle.dietQuality < 5 ? 15 : 0)
    ));

    const stressLevel = Math.min(100, Math.max(0,
      (data.lifestyle.exerciseFrequency < 2 ? 30 : 0) +
      (data.lifestyle.alcoholConsumption > 10 ? 25 : 0) +
      (data.symptoms.length > 3 ? 20 : 0) +
      (data.medicalHistory.length > 2 ? 15 : 0)
    ));

    const organStrain = {
      heart: Math.min(100, hypertensionRisk + stressLevel * 0.5),
      lungs: Math.min(100, (data.lifestyle.smoking ? 50 : 0) + stressLevel * 0.3),
      kidney: Math.min(100, diabetesRisk * 0.8 + hypertensionRisk * 0.6)
    };

    return {
      hypertensionRisk,
      diabetesRisk,
      stressLevel,
      organStrain
    };
  };

  const risks = calculateRisks(userData);

  const getRiskColor = (risk: number): string => {
    if (risk < 30) return '#28a745'; // green
    if (risk < 70) return '#ffc107'; // yellow
    return '#dc3545'; // red
  };

  const getRiskLevel = (risk: number): string => {
    if (risk < 30) return 'Low';
    if (risk < 70) return 'Medium';
    return 'High';
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">AI Digital Twin - Health Risk Assessment</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Risk Summary */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Health Risks</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span>Hypertension Risk:</span>
                <div className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getRiskColor(risks.hypertensionRisk) }}
                  ></div>
                  <span className="font-medium">{getRiskLevel(risks.hypertensionRisk)} ({risks.hypertensionRisk.toFixed(0)}%)</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>Diabetes Risk:</span>
                <div className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getRiskColor(risks.diabetesRisk) }}
                  ></div>
                  <span className="font-medium">{getRiskLevel(risks.diabetesRisk)} ({risks.diabetesRisk.toFixed(0)}%)</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span>Stress Level:</span>
                <div className="flex items-center space-x-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: getRiskColor(risks.stressLevel) }}
                  ></div>
                  <span className="font-medium">{getRiskLevel(risks.stressLevel)} ({risks.stressLevel.toFixed(0)}%)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Virtual Body Representation */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Organ Strain Visualization</h3>
            <div className="flex justify-center">
              <svg width="200" height="300" viewBox="0 0 200 300" className="border rounded-lg">
                {/* Body outline */}
                <ellipse cx="100" cy="80" rx="40" ry="50" fill="none" stroke="#ccc" strokeWidth="2" />
                <rect x="70" y="130" width="60" height="120" fill="none" stroke="#ccc" strokeWidth="2" />

                {/* Heart */}
                <path d="M100 160 Q90 150 100 140 Q110 150 100 160 Z" fill={getRiskColor(risks.organStrain.heart)} />
                <text x="100" y="175" textAnchor="middle" fontSize="10" fill="#fff">Heart</text>

                {/* Lungs */}
                <rect x="75" y="180" width="20" height="40" fill={getRiskColor(risks.organStrain.lungs)} />
                <rect x="105" y="180" width="20" height="40" fill={getRiskColor(risks.organStrain.lungs)} />
                <text x="100" y="205" textAnchor="middle" fontSize="10" fill="#fff">Lungs</text>

                {/* Kidneys */}
                <ellipse cx="85" cy="240" rx="8" ry="15" fill={getRiskColor(risks.organStrain.kidney)} />
                <ellipse cx="115" cy="240" rx="8" ry="15" fill={getRiskColor(risks.organStrain.kidney)} />
                <text x="100" y="260" textAnchor="middle" fontSize="10" fill="#fff">Kidneys</text>
              </svg>
            </div>
            <div className="text-center text-sm text-gray-600">
              Color coding: Green (Low), Yellow (Medium), Red (High)
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Recommendations</h3>
          <ul className="text-sm space-y-1">
            {risks.hypertensionRisk > 50 && <li>• Monitor blood pressure regularly and consult a healthcare provider</li>}
            {risks.diabetesRisk > 50 && <li>• Consider lifestyle changes to reduce diabetes risk</li>}
            {risks.stressLevel > 50 && <li>• Practice stress management techniques like meditation or exercise</li>}
            {risks.organStrain.heart > 50 && <li>• Focus on cardiovascular health through diet and exercise</li>}
            {risks.organStrain.lungs > 50 && <li>• Avoid smoking and improve air quality</li>}
            {risks.organStrain.kidney > 50 && <li>• Stay hydrated and maintain healthy blood pressure</li>}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIDigitalTwin;
