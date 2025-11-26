import React from 'react';
import { Card, CardContent } from './ui/card';

interface ChronicConditionData {
  trends: string;
  alerts: string[];
  medicineReminders: string[];
}

const ChronicDiseaseCard: React.FC<{ title: string; content: string | string[]; type: 'trends' | 'alerts' | 'reminders' }> = ({ title, content, type }) => {
  const getColor = () => {
    switch (type) {
      case 'trends': return '#17a2b8';
      case 'alerts': return '#dc3545';
      case 'reminders': return '#28a745';
      default: return '#007bff';
    }
  };

  const renderContent = () => {
    if (type === 'trends') {
      return <p>{content as string}</p>;
    } else {
      const items = content as string[];
      if (items.length > 0) {
        return (
          <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
            {items.map((item, idx) => (
              <li key={idx} style={{ color: getColor() }}>{item}</li>
            ))}
          </ul>
        );
      } else {
        return <p>No {type === 'alerts' ? 'alerts' : 'medicine reminders'}.</p>;
      }
    }
  };

  return (
    <Card>
      <CardContent style={{ padding: '1rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem', color: getColor() }}>
          {title}
        </h3>
        {renderContent()}
      </CardContent>
    </Card>
  );
};

type CompanionProps = Partial<{
  diabetes: ChronicConditionData
  bloodPressure: ChronicConditionData
  asthma: ChronicConditionData
  pregnancy: ChronicConditionData
}>

const ChronicDiseaseCompanion: React.FC<CompanionProps> = (props) => {
  const defaults: { [k: string]: ChronicConditionData } = {
    diabetes: {
      trends: 'Blood sugar levels slightly elevated over last month.',
      alerts: ['Check blood sugar daily', 'Schedule quarterly HbA1c test'],
      medicineReminders: ['Metformin: 500mg twice daily']
    },
    bloodPressure: {
      trends: 'Blood pressure readings mostly within normal range.',
      alerts: [],
      medicineReminders: ['Lisinopril: 10mg once daily']
    },
    asthma: {
      trends: 'Asthma symptoms stable with occasional mild wheezing.',
      alerts: ['Avoid allergens and strong scents'],
      medicineReminders: ['Albuterol inhaler: as needed']
    },
    pregnancy: {
      trends: 'Pregnancy progressing normally at 20 weeks.',
      alerts: ['Next OB/GYN appointment in 2 weeks'],
      medicineReminders: ['Prenatal vitamins: daily']
    }
  }

  const conditions: { name: string; data: ChronicConditionData }[] = [
    { name: 'Diabetes', data: props.diabetes ?? defaults.diabetes },
    { name: 'Blood Pressure', data: props.bloodPressure ?? defaults.bloodPressure },
    { name: 'Asthma', data: props.asthma ?? defaults.asthma },
    { name: 'Pregnancy', data: props.pregnancy ?? defaults.pregnancy }
  ]

  return (
    <section style={{ marginTop: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff', marginBottom: '1rem' }}>
        Chronic Disease Companion
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
        {conditions.map((condition) => (
          <React.Fragment key={condition.name}>
            <ChronicDiseaseCard
              title={`${condition.name} Trends`}
              content={condition.data.trends}
              type="trends"
            />
            <ChronicDiseaseCard
              title={`${condition.name} Alerts`}
              content={condition.data.alerts}
              type="alerts"
            />
            <ChronicDiseaseCard
              title={`${condition.name} Medicine Reminders`}
              content={condition.data.medicineReminders}
              type="reminders"
            />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default ChronicDiseaseCompanion;
