import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const Welcome: React.FC = () => {
  const [showAuthOptions, setShowAuthOptions] = useState(false);

  const handleGetStarted = () => {
    setShowAuthOptions(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white p-8 rounded-lg shadow-lg mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Welcome to DNHEALTH 👋
          </h1>
          <p className="text-xl text-gray-600 mb-4 max-w-2xl mx-auto">
            Your trusted digital healthcare partner for wellness and care.
          </p>
          <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
            Consult doctors, order medicines, and manage your health — all in one place.
          </p>
          {!showAuthOptions ? (
            <div className="flex justify-center">
              <Button
                onClick={handleGetStarted}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg"
              >
                Get Started
              </Button>
            </div>
          ) : (
            <div className="flex justify-center space-x-6">
              <Link to="/login">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg">
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg text-lg">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-base font-semibold text-gray-900 mb-2">Easy Appointments</h3>
            <p className="text-sm text-gray-600">Schedule and manage your medical appointments effortlessly.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-base font-semibold text-gray-900 mb-2">Prescription Tracking</h3>
            <p className="text-sm text-gray-600">Keep track of your medications and refill reminders.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-base font-semibold text-gray-900 mb-2">Health Records</h3>
            <p className="text-sm text-gray-600">Access your medical history and health data securely.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
