import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';

const AppointmentsScreen: React.FC = () => {
  const doctors = [
    { id: '1', name: 'Dr. John Doe', specialty: 'Cardiology' },
    { id: '2', name: 'Dr. Jane Smith', specialty: 'Pediatrics' },
    { id: '3', name: 'Dr. Bob Johnson', specialty: 'Dermatology' },
  ];

  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    reason: '',
  });
  const [errors, setErrors] = useState<any>({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors: any = {};
    if (!formData.patientName) newErrors.patientName = 'Patient name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.date) newErrors.date = 'Date is required';
    else if (new Date(formData.date) < new Date()) newErrors.date = 'Date must be in the future';
    if (!formData.time) newErrors.time = 'Time is required';
    if (!formData.reason) newErrors.reason = 'Reason is required';
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      console.log('Appointment booked:', { doctor: selectedDoctor, ...formData });
      setSuccessMessage('Appointment booked successfully!');
      setFormData({
        patientName: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        reason: '',
      });
      setErrors({});
      setShowForm(false);
      setSelectedDoctor(null);
    } else {
      setErrors(validationErrors);
      setSuccessMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <Card className="mb-8">
          <CardContent>
            <h1 className="text-3xl font-bold text-center">Doctor List & Appointment Page</h1>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {doctors.map((doctor) => (
                <div key={doctor.id} className="bg-white p-6 rounded-lg shadow-md">
                  <h2 className="text-xl font-bold mb-2">{doctor.name}</h2>
                  <p className="text-gray-600 mb-4">Specialty: {doctor.specialty}</p>
                  <Button
                    onClick={() => {
                      setSelectedDoctor(doctor);
                      setShowForm(true);
                      setSuccessMessage('');
                    }}
                    className="w-full"
                  >
                    Book Appointment
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {showForm && selectedDoctor && (
          <Card className="mt-8 bg-white">
            <CardContent>
              <h2 className="text-2xl font-bold mb-4">Book Appointment with {selectedDoctor.name}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Patient Name</label>
                  <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                  {errors.patientName && <p className="text-red-500 text-sm">{errors.patientName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                  {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                  {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  />
                  {errors.time && <p className="text-red-500 text-sm">{errors.time}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Reason for Visit</label>
                  <textarea
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md"
                    rows={3}
                  />
                  {errors.reason && <p className="text-red-500 text-sm">{errors.reason}</p>}
                </div>
                <Button type="submit" className="w-full">
                  Book Appointment
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {successMessage && (
          <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-md">
            {successMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentsScreen;
