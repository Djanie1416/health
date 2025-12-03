import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer.jsx';
import HomeScreen from './pages/HomeScreen';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Prescriptions from './pages/PrescriptionsScreen';
import EPharmacyDashboard from './pages/EPharmacyDashboard';
import SymptomChecker from './pages/SymptomChecker';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import ConsultDoctor from './pages/ConsultDoctor';
import HealthInsurance from './pages/HealthInsurance';
import OutbreakRadar from './pages/OutbreakRadar';
import AdminDashboard from './pages/AdminDashboard';
import LabTechnicianDashboard from './pages/LabTechnicianDashboard';


function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <div style={{ flex: 1, position: 'relative', paddingTop: '80px' }}>
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/prescriptions" element={<Prescriptions />} />
            <Route path="/e-pharmacy" element={<EPharmacyDashboard />} />
            <Route path="/symptom-checker" element={<SymptomChecker />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/consult-doctor" element={<ConsultDoctor />} />
            <Route path="/health-insurance" element={<HealthInsurance />} />

            <Route path="/outbreak-radar" element={<OutbreakRadar />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/lab-technician-dashboard" element={<LabTechnicianDashboard />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
