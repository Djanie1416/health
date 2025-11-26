import React from 'react';

interface StudentCardProps {
  name: string;
  className: string;
  riskScore: number;
  attendance: number;
  grade: string;
}

const StudentCard: React.FC<StudentCardProps> = ({ name, className, riskScore, attendance, grade }) => {
  const getRiskColor = (score: number) => {
    if (score >= 80) return 'bg-red-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 m-2">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-gray-600">Class: {className}</p>
      <div className="mt-2">
        <span className={`inline-block px-2 py-1 rounded text-white text-sm ${getRiskColor(riskScore)}`}>
          Risk: {riskScore}%
        </span>
      </div>
      <div className="mt-2 text-sm">
        <p>Attendance: {attendance}%</p>
        <p>Grade: {grade}</p>
      </div>
      <div className="mt-4 space-x-2">
        <button className="bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm">
          View Details
        </button>
        <button className="bg-green-500 hover:bg-green-700 text-white px-3 py-1 rounded text-sm">
          Assign Mentor
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
