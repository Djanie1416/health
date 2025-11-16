import React from 'react';
import Navbar from '../components/Navbar';

const DoctorConsultationDashboard: React.FC = () => {
  const [selectedDoctor, setSelectedDoctor] = React.useState<string>('');
  const [consultationType, setConsultationType] = React.useState<string>('');

  const doctors = [
    { name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', rating: 4.9, image: '👩‍⚕️', price: '₵50', availableTimes: '9:00 AM - 5:00 PM' },
    { name: 'Dr. Michael Chen', specialty: 'General Physician', rating: 4.8, image: '👨‍⚕️', price: '₵40', availableTimes: '8:00 AM - 6:00 PM' },
    { name: 'Dr. Emily Davis', specialty: 'Dermatologist', rating: 4.9, image: '👩‍⚕️', price: '₵60', availableTimes: '10:00 AM - 4:00 PM' },
  ];

  const handleConsultation = (doctor: string, type: string) => {
    alert(`Starting ${type} consultation with ${doctor}`);
  };

  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr auto', minHeight: '100vh' }}>
      <Navbar />
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-vital-blue to-vital-cyan">
        {/* Animated Background Particles */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>

        <div className="relative z-10 px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-vital-white mb-4 font-poppins">
              Doctor Consultation Dashboard
            </h1>
            <p className="text-xl text-gray-300 font-inter">
              Connect with certified doctors instantly via video or voice call
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor, index) => (
              <div key={index} className="glass-card p-6 hover:scale-105 transition-all duration-300">
                <div className="text-center mb-4">
                  <div className="text-6xl mb-4">{doctor.image}</div>
                  <h3 className="text-xl font-semibold text-vital-white mb-2">{doctor.name}</h3>
                  <p className="text-vital-cyan mb-2">{doctor.specialty}</p>
                  <div className="flex items-center justify-center mb-4">
                    <span className="text-yellow-400 mr-1">⭐</span>
                    <span className="text-vital-white">{doctor.rating}</span>
                  </div>
                  <p className="text-vital-green font-bold text-lg mb-2">{doctor.price}</p>
                  <p className="text-gray-300 text-sm mb-4">Available: {doctor.availableTimes}</p>
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => handleConsultation(doctor.name, 'Video Call')}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-opacity-80 transition-colors flex items-center justify-center"
                  >
                    📹 Video Call - {doctor.price}
                  </button>
                  <button
                    onClick={() => handleConsultation(doctor.name, 'Voice Call')}
                    className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-opacity-80 transition-colors flex items-center justify-center"
                  >
                    📞 Voice Call - ₵{parseInt(doctor.price.replace('₵', '')) - 10}
                  </button>
                  <button className="w-full bg-vital-cyan text-white py-2 rounded-lg font-semibold hover:bg-opacity-80 transition-colors">
                    Schedule Later
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Features */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-6 text-center">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-xl font-semibold text-vital-white mb-2">24/7 Availability</h3>
              <p className="text-gray-300">Consult doctors anytime, anywhere</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold text-vital-white mb-2">Secure & Private</h3>
              <p className="text-gray-300">End-to-end encrypted consultations</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-semibold text-vital-white mb-2">Flexible Payment</h3>
              <p className="text-gray-300">Pay per consultation in cedis</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorConsultationDashboard;
