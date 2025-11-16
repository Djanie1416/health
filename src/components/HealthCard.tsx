import React from 'react';

interface HealthCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
}

const HealthCard: React.FC<HealthCardProps> = ({ icon, title, value, unit, trend }) => {
  return (
    <div className="glass-card p-6 hover:scale-105 transition-all duration-300 cursor-pointer group">
      <div className="flex items-center justify-between mb-4">
        <div className="text-3xl text-vital-white group-hover:text-vital-green transition-colors duration-300">
          {icon}
        </div>
        {trend && (
          <div className={`text-sm font-medium ${
            trend === 'up' ? 'text-green-400' :
            trend === 'down' ? 'text-red-400' : 'text-gray-400'
          }`}>
            {trend === 'up' ? '↗' : trend === 'down' ? '↘' : '→'}
          </div>
        )}
      </div>
      <div className="text-2xl font-bold text-vital-white mb-1">
        {value} {unit && <span className="text-lg text-gray-300">{unit}</span>}
      </div>
      <div className="text-sm text-gray-300 font-medium">{title}</div>
    </div>
  );
};

export default HealthCard;
