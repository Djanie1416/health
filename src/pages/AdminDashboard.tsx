import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';

interface LabTestBooking {
  id: number;
  userName: string;
  testName: string;
  status: 'pending' | 'approved' | 'rejected' | 'collected' | 'in_progress' | 'completed';
  dateBooked: string;
  phlebotomist?: string;
  priority?: 'normal' | 'emergency';
}

interface TestResult {
  id: number;
  userName: string;
  testName: string;
  status: 'pending' | 'uploaded' | 'reviewed';
  dateCompleted?: string;
  resultFile?: string;
}

interface Technician {
  id: number;
  name: string;
  assignedTests: number;
  specialization?: string;
}

interface Payment {
  id: number;
  userName: string;
  amount: number;
  status: 'pending' | 'completed' | 'refunded';
  date: string;
  method?: string;
  transactionId?: string;
  description?: string;
  refundReason?: string;
  refundedAmount?: number;
}

interface PaymentGateway {
  id: string;
  name: string;
  type: 'momo' | 'visa' | 'paypal';
  status: 'active' | 'inactive' | 'maintenance';
  config: {
    apiKey?: string;
    merchantId?: string;
    networks?: string[];
    fees?: number;
  };
}

interface PartnerPayout {
  id: number;
  partnerName: string;
  partnerType: 'doctor' | 'lab' | 'rider';
  amount: number;
  status: 'pending' | 'processed' | 'paid';
  date: string;
  period: string;
  transactionId?: string;
}

interface RevenueReport {
  period: string;
  totalRevenue: number;
  transactionCount: number;
  averageTransaction: number;
  topServices: { service: string; revenue: number }[];
  growth: number;
}

interface Notification {
  id: number;
  userName: string;
  message: string;
  type: 'email' | 'sms' | 'whatsapp';
}

interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'doctor' | 'lab_technician' | 'delivery_rider' | 'admin';
  verified: boolean;
  blocked: boolean;
  createdAt: string;
  lastLogin?: string;
}

interface Doctor {
  id: number;
  name: string;
  email: string;
  specialization: string;
  verified: boolean;
  consultations: number;
  rating: number;
  pendingApproval: boolean;
  schedule: string[];
  consultationPrice: number;
  credentials?: {
    licenseNumber: string;
    specializationCert: string;
    experience: string;
    education: string;
    submittedDate: string;
  };
}

interface LabTest {
  id: number;
  name: string;
  category: string;
  price: number;
  discount?: number;
  instructions: string;
  partnerLab?: string;
}

interface PharmacyProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  prescriptionRequired: boolean;
  discount?: number;
  description?: string;
  manufacturer?: string;
  expiryDate?: string;
}

interface PharmacyPartner {
  id: number;
  name: string;
  location: string;
  contact: string;
  rating: number;
  active: boolean;
  services: string[];
  commission: number;
}

interface PrescriptionApproval {
  id: number;
  userName: string;
  productName: string;
  prescriptionImage?: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  approvedDate?: string;
  rejectionReason?: string;
}

interface Order {
  id: number;
  userName: string;
  items: string[];
  status: 'pending' | 'packed' | 'on_way' | 'delivered' | 'cancelled';
  rider?: string;
  date: string;
  total: number;
  deliveryAddress?: string;
  estimatedDelivery?: string;
  prescriptionRequired: boolean;
  insuranceCovered: boolean;
}

interface DeliveryRider {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: 'available' | 'busy' | 'offline';
  currentOrders: number;
  rating: number;
  vehicleType: 'motorcycle' | 'car' | 'bicycle';
  location: string;
}

interface Report {
  id: string;
  title: string;
  type: 'revenue' | 'usage' | 'performance';
  data: any;
}

interface SupportTicket {
  id: number;
  userName: string;
  issue: string;
  status: 'open' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
}

interface HealthCampaign {
  id: number;
  title: string;
  content: string;
  type: 'article' | 'advisory' | 'alert';
  published: boolean;
}

interface Consultation {
  id: number;
  patientName: string;
  doctorName: string;
  symptoms: string;
  status: 'pending' | 'in_progress' | 'completed';
  dateRequested: string;
  requiresLabTest: boolean;
}

interface AIHealthRule {
  id: number;
  condition: string;
  score: number;
  message: string;
}

interface InsuranceClaim {
  id: number;
  userName: string;
  claimType: 'medical' | 'pharmacy' | 'lab';
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'paid';
  dateSubmitted: string;
  description: string;
  approvedAmount?: number;
  rejectionReason?: string;
  documents?: string[];
  processedDate?: string;
}

interface AuthorizedTest {
  id: number;
  testName: string;
  insuranceCovered: boolean;
  coveragePercentage: number;
  maxCoverageAmount: number;
  requirements: string[];
  active: boolean;
  category: string;
  description?: string;
}

interface InsurancePolicy {
  id: number;
  name: string;
  type: 'individual' | 'family' | 'corporate';
  coveragePercentage: number;
  deductible: number;
  copay: number;
  outOfPocketMax: number;
  monthlyPremium: number;
  description: string;
  active: boolean;
  enrolledUsers: number;
  createdDate: string;
  lastModified: string;
}

interface InsurancePartner {
  id: number;
  name: string;
  companyType: 'insurance_provider' | 'reinsurance' | 'broker';
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  onboardingStatus: 'pending' | 'under_review' | 'approved' | 'rejected' | 'active';
  submittedDate: string;
  approvedDate?: string;
  rejectionReason?: string;
  commissionRate: number;
  policiesOffered: string[];
  documents: string[];
  notes?: string;
}

interface BroadcastMessage {
  id: number;
  title: string;
  message: string;
  type: 'broadcast' | 'reminder' | 'alert';
  targetAudience: 'all' | 'patients' | 'doctors' | 'lab_technicians';
  channels: ('email' | 'sms' | 'whatsapp')[];
  scheduledDate?: string;
  sent: boolean;
  sentDate?: string;
}

interface AutomatedNotification {
  id: number;
  trigger: string;
  message: string;
  channels: ('email' | 'sms' | 'whatsapp')[];
  active: boolean;
  delayHours?: number;
}

interface Complaint {
  id: number;
  userName: string;
  complaintType: 'service' | 'billing' | 'technical' | 'doctor' | 'other';
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  dateSubmitted: string;
  priority: 'low' | 'medium' | 'high';
  doctorId?: number; // For doctor-specific complaints
}

interface Dispute {
  id: number;
  userName: string;
  disputeType: 'doctor-patient' | 'lab-patient';
  description: string;
  status: 'open' | 'in_progress' | 'resolved';
  dateSubmitted: string;
  involvedParty: string;
  resolution?: string;
}

interface Refund {
  id: number;
  userName: string;
  amount: number;
  reason: string;
  status: 'pending' | 'approved' | 'processed' | 'rejected';
  dateRequested: string;
  transactionId?: string;
}

interface ChatMessage {
  id: number;
  userName: string;
  message: string;
  timestamp: string;
  isAdmin: boolean;
}

interface CriticalLabAlert {
  id: number;
  testName: string;
  patientName: string;
  alertType: 'critical' | 'urgent' | 'abnormal';
  value: string;
  normalRange: string;
  labTechnician: string;
  status: 'active' | 'acknowledged' | 'resolved';
  dateTriggered: string;
  priority: 'high' | 'medium' | 'low';
  notes?: string;
}

interface HospitalContact {
  id: number;
  hospitalName: string;
  department: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: boolean;
  services: string[];
  active: boolean;
  lastUpdated: string;
  notes?: string;
}

interface FastResponseNotification {
  id: number;
  title: string;
  message: string;
  recipientType: 'doctors' | 'lab_technicians' | 'hospitals' | 'all';
  channels: ('sms' | 'email' | 'whatsapp' | 'app')[];
  priority: 'critical' | 'urgent' | 'normal';
  status: 'sent' | 'pending' | 'failed';
  sentDate?: string;
  triggeredBy: string;
  responseRequired: boolean;
  responseDeadline?: string;
  responses?: { contact: string; response: string; timestamp: string }[];
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userRole = localStorage.getItem('userRole');
    if (isLoggedIn !== 'true' || userRole !== 'admin') {
      navigate('/login');
    }
  }, [navigate]);

  const [activeSection, setActiveSection] = useState<string>('overview');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [paymentSearch, setPaymentSearch] = useState<string>('');
  const [paymentPage, setPaymentPage] = useState<number>(1);
  const [payoutFilter, setPayoutFilter] = useState<string>('all');
  const [payoutSearch, setPayoutSearch] = useState<string>('');
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showEditModal, setShowEditModal] = useState<boolean>(false);
  const [showAddProductModal, setShowAddProductModal] = useState<boolean>(false);
  const [showEditProductModal, setShowEditProductModal] = useState<boolean>(false);
  const [showAddPartnerModal, setShowAddPartnerModal] = useState<boolean>(false);
  const [showEditPartnerModal, setShowEditPartnerModal] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<PharmacyProduct | null>(null);
  const [editingPartner, setEditingPartner] = useState<PharmacyPartner | null>(null);
  const [editingLabTest, setEditingLabTest] = useState<LabTest | null>(null);
  const [showEditLabTestModal, setShowEditLabTestModal] = useState<boolean>(false);
  const [newProduct, setNewProduct] = useState<PharmacyProduct>({ id: Date.now(), name: '', category: '', price: 0, stock: 0, prescriptionRequired: false, discount: 0, description: '', manufacturer: '', expiryDate: '' });
  const [newPartner, setNewPartner] = useState<PharmacyPartner>({ id: Date.now(), name: '', location: '', contact: '', rating: 0, active: true, services: [], commission: 0 });
  const [partnerPayouts, setPartnerPayouts] = useState<PartnerPayout[]>([
    { id: 1, partnerName: 'Dr. Smith', partnerType: 'doctor', amount: 500, status: 'pending', date: '2023-10-01', period: 'September 2023', transactionId: 'PAY-001' },
    { id: 2, partnerName: 'MediCare Pharmacy', partnerType: 'lab', amount: 750, status: 'processed', date: '2023-10-02', period: 'September 2023', transactionId: 'PAY-002' },
    { id: 3, partnerName: 'Alex Thompson', partnerType: 'rider', amount: 300, status: 'paid', date: '2023-10-03', period: 'September 2023', transactionId: 'PAY-003' },
    { id: 4, partnerName: 'Dr. Johnson', partnerType: 'doctor', amount: 600, status: 'pending', date: '2023-10-04', period: 'September 2023' },
    { id: 5, partnerName: 'HealthLab Ghana', partnerType: 'lab', amount: 1200, status: 'processed', date: '2023-10-05', period: 'September 2023', transactionId: 'PAY-004' },
  ]);

  // Mock data for all sections
  const [labBookings, setLabBookings] = useState<LabTestBooking[]>([
    { id: 1, userName: 'John Doe', testName: 'Blood Test', status: 'pending', dateBooked: '2023-10-01' },
    { id: 2, userName: 'Jane Smith', testName: 'Urine Test', status: 'pending', dateBooked: '2023-10-02' },
  ]);

  const [testResults, setTestResults] = useState<TestResult[]>([
    { id: 1, userName: 'John Doe', testName: 'Blood Test', status: 'pending' },
  ]);



  const [payments, setPayments] = useState<Payment[]>([
    { id: 1, userName: 'John Doe', amount: 50, status: 'pending', date: '2023-10-01', method: 'card', description: 'Lab Test Payment' },
    { id: 2, userName: 'Jane Smith', amount: 75, status: 'completed', date: '2023-09-28', method: 'momo', transactionId: 'MOMO-12345', description: 'Consultation Fee' },
    { id: 3, userName: 'Bob Johnson', amount: 120, status: 'completed', date: '2023-09-25', method: 'card', transactionId: 'CARD-67890', description: 'Pharmacy Order' },
    { id: 4, userName: 'Alice Brown', amount: 200, status: 'refunded', date: '2023-09-20', method: 'paypal', transactionId: 'PAY-11111', refundReason: 'Service not provided', refundedAmount: 200, description: 'Consultation Fee' },
    { id: 5, userName: 'Charlie Wilson', amount: 35, status: 'completed', date: '2023-09-18', method: 'momo', transactionId: 'MOMO-22222', description: 'Medicine Purchase' },
  ]);

  const [paymentGateways] = useState<PaymentGateway[]>([
    { id: 'momo', name: 'Mobile Money (Momo)', type: 'momo', status: 'active', config: { networks: ['MTN', 'Vodafone', 'AirtelTigo'], fees: 1.5 } },
    { id: 'visa', name: 'Visa/Mastercard', type: 'visa', status: 'active', config: { merchantId: 'DNHEALTH001', fees: 2.9 } },
    { id: 'paypal', name: 'PayPal', type: 'paypal', status: 'maintenance', config: { apiKey: 'hidden', fees: 3.4 } },
  ]);







  const [users, setUsers] = useState<User[]>([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', verified: true, blocked: false, createdAt: '2023-01-15', lastLogin: '2023-10-01' },
    { id: 2, name: 'Admin User', email: 'admin@example.com', role: 'admin', verified: true, blocked: false, createdAt: '2023-01-10', lastLogin: '2023-10-02' },
  ]);

  const [doctors] = useState<Doctor[]>([
    { id: 1, name: 'Dr. Smith', email: 'smith@dnhealth.com', specialization: 'Cardiology', verified: true, consultations: 150, rating: 4.8, pendingApproval: false, schedule: ['Mon-Fri 9AM-5PM'], consultationPrice: 150 },
    { id: 2, name: 'Dr. Johnson', email: 'johnson@dnhealth.com', specialization: 'Dermatology', verified: true, consultations: 120, rating: 4.6, pendingApproval: false, schedule: ['Mon-Fri 10AM-6PM'], consultationPrice: 120 },
    { id: 3, name: 'Dr. Brown', email: 'brown@dnhealth.com', specialization: 'Pediatrics', verified: false, consultations: 0, rating: 0, pendingApproval: true, schedule: [], consultationPrice: 100, credentials: { licenseNumber: 'MD-12345', specializationCert: 'Pediatric Medicine', experience: '5 years', education: 'MBBS, University of Ghana', submittedDate: '2023-10-01' } },
    { id: 4, name: 'Dr. Davis', email: 'davis@dnhealth.com', specialization: 'Neurology', verified: false, consultations: 0, rating: 0, pendingApproval: true, schedule: [], consultationPrice: 180, credentials: { licenseNumber: 'MD-67890', specializationCert: 'Neurology', experience: '8 years', education: 'MBBS, Kwame Nkrumah University', submittedDate: '2023-10-05' } },
  ]);

  const [labTests, setLabTests] = useState<LabTest[]>([
    { id: 1, name: 'Complete Blood Count', category: 'Blood Test', price: 50, instructions: 'Fasting required', partnerLab: 'LabCorp' },
    { id: 2, name: 'Lipid Profile', category: 'Blood Test', price: 75, instructions: 'Fasting required', partnerLab: 'Quest Diagnostics' },
  ]);

  const [pharmacyProducts, setPharmacyProducts] = useState<PharmacyProduct[]>([
    { id: 1, name: 'Paracetamol', category: 'Pain Relief', price: 5, stock: 100, prescriptionRequired: false, discount: 10, description: 'Fast-acting pain relief for headaches and fever', manufacturer: 'PharmaCorp', expiryDate: '2025-12-31' },
    { id: 2, name: 'Insulin', category: 'Diabetes Care', price: 20, stock: 50, prescriptionRequired: true, discount: 0, description: 'Long-acting insulin for diabetes management', manufacturer: 'MediLabs', expiryDate: '2024-08-15' },
    { id: 3, name: 'Vitamin D Supplements', category: 'Supplements', price: 15, stock: 75, prescriptionRequired: false, discount: 5, description: 'Essential vitamin D for bone health', manufacturer: 'NutriHealth', expiryDate: '2026-03-20' },
    { id: 4, name: 'Baby Formula', category: 'Baby Care', price: 25, stock: 30, prescriptionRequired: false, discount: 0, description: 'Complete nutrition for infants', manufacturer: 'BabyCare Inc', expiryDate: '2025-06-10' },
    { id: 5, name: 'Blood Pressure Monitor', category: 'Medical Devices', price: 50, stock: 20, prescriptionRequired: false, discount: 15, description: 'Digital blood pressure monitoring device', manufacturer: 'MediTech', expiryDate: '2027-01-05' },
  ]);

  const [pharmacyPartners, setPharmacyPartners] = useState<PharmacyPartner[]>([
    { id: 1, name: 'PharmaPlus Pharmacy', location: 'Accra Central', contact: '+233 24 123 4567', rating: 4.8, active: true, services: ['Delivery', 'Consultation'], commission: 5 },
    { id: 2, name: 'MediCare Pharmacy', location: 'East Legon', contact: '+233 24 234 5678', rating: 4.6, active: true, services: ['Delivery', 'Insurance'], commission: 4 },
    { id: 3, name: 'HealthHub Pharmacy', location: 'Tema', contact: '+233 24 345 6789', rating: 4.4, active: false, services: ['Delivery'], commission: 6 },
  ]);

  const [prescriptionApprovals, setPrescriptionApprovals] = useState<PrescriptionApproval[]>([
    { id: 1, userName: 'John Doe', productName: 'Insulin', prescriptionImage: 'prescription1.jpg', status: 'pending', submittedDate: '2023-10-01' },
    { id: 2, userName: 'Jane Smith', productName: 'Antibiotics', prescriptionImage: 'prescription2.jpg', status: 'approved', submittedDate: '2023-09-28', approvedDate: '2023-09-29' },
    { id: 3, userName: 'Bob Johnson', productName: 'Pain Medication', prescriptionImage: 'prescription3.jpg', status: 'rejected', submittedDate: '2023-09-25', rejectionReason: 'Invalid prescription' },
  ]);

  const [orders, setOrders] = useState<Order[]>([
    { id: 1, userName: 'John Doe', items: ['Paracetamol', 'Bandages'], status: 'pending', date: '2023-10-01', total: 25, deliveryAddress: '123 Main St, Accra', estimatedDelivery: '2023-10-01 14:00', prescriptionRequired: false, insuranceCovered: false },
    { id: 2, userName: 'Jane Smith', items: ['Insulin'], status: 'packed', date: '2023-10-02', total: 20, deliveryAddress: '456 Oak Ave, Accra', estimatedDelivery: '2023-10-02 16:00', prescriptionRequired: true, insuranceCovered: true },
    { id: 3, userName: 'Bob Johnson', items: ['Vitamin D Supplements', 'Blood Pressure Monitor'], status: 'on_way', rider: 'Alex Thompson', date: '2023-10-03', total: 75, deliveryAddress: '789 Pine Rd, Accra', estimatedDelivery: '2023-10-03 12:00', prescriptionRequired: false, insuranceCovered: false },
    { id: 4, userName: 'Alice Brown', items: ['Baby Formula'], status: 'delivered', rider: 'Maria Garcia', date: '2023-10-04', total: 25, deliveryAddress: '321 Elm St, Accra', estimatedDelivery: '2023-10-04 10:00', prescriptionRequired: false, insuranceCovered: false },
    { id: 5, userName: 'Charlie Wilson', items: ['Complete Blood Count Kit'], status: 'cancelled', date: '2023-10-05', total: 50, deliveryAddress: '654 Maple Dr, Accra', estimatedDelivery: '2023-10-05 15:00', prescriptionRequired: true, insuranceCovered: true },
  ]);

  const [deliveryRiders] = useState<DeliveryRider[]>([
    { id: 1, name: 'Alex Thompson', email: 'alex@dnhealth.com', phone: '+233 24 123 4567', status: 'available', currentOrders: 0, rating: 4.8, vehicleType: 'motorcycle', location: 'Accra Central' },
    { id: 2, name: 'Maria Garcia', email: 'maria@dnhealth.com', phone: '+233 24 234 5678', status: 'busy', currentOrders: 2, rating: 4.9, vehicleType: 'car', location: 'East Legon' },
    { id: 3, name: 'Kwame Osei', email: 'kwame@dnhealth.com', phone: '+233 24 345 6789', status: 'available', currentOrders: 0, rating: 4.7, vehicleType: 'bicycle', location: 'Tema' },
    { id: 4, name: 'Sarah Johnson', email: 'sarah@dnhealth.com', phone: '+233 24 456 7890', status: 'offline', currentOrders: 0, rating: 4.6, vehicleType: 'motorcycle', location: 'Takoradi' },
  ]);

  const [reports] = useState<Report[]>([
    { id: '1', title: 'Monthly Revenue Report', type: 'revenue', data: { total: 50000 } },
    { id: '2', title: 'User Activity Report', type: 'usage', data: { activeUsers: 1000 } },
  ]);

  const [supportTickets] = useState<SupportTicket[]>([
    { id: 1, userName: 'John Doe', issue: 'Cannot access lab results', status: 'open', priority: 'high' },
    { id: 2, userName: 'Jane Smith', issue: 'Payment not processed', status: 'in_progress', priority: 'medium' },
  ]);

  const [criticalAlerts] = useState<CriticalLabAlert[]>([
    { id: 1, testName: 'Blood Glucose', patientName: 'John Doe', alertType: 'critical', value: '450 mg/dL', normalRange: '70-140 mg/dL', labTechnician: 'Dr. Smith', status: 'active', dateTriggered: '2023-10-01', priority: 'high', notes: 'Patient diabetic, requires immediate attention' },
    { id: 2, testName: 'Troponin', patientName: 'Jane Smith', alertType: 'urgent', value: '0.8 ng/mL', normalRange: '<0.04 ng/mL', labTechnician: 'Dr. Johnson', status: 'acknowledged', dateTriggered: '2023-10-02', priority: 'high', notes: 'Possible myocardial infarction' },
  ]);

  const [hospitalContacts] = useState<HospitalContact[]>([
    { id: 1, hospitalName: 'Korle Bu Teaching Hospital', department: 'Emergency', contactPerson: 'Dr. Mensah', phone: '+233 24 123 4567', email: 'emergency@korlebu.gov.gh', address: 'Accra, Ghana', emergencyContact: true, services: ['Emergency Care', 'Cardiology'], active: true, lastUpdated: '2023-09-15', notes: '24/7 emergency services' },
    { id: 2, hospitalName: 'Ridge Hospital', department: 'Laboratory', contactPerson: 'Ms. Boateng', phone: '+233 24 234 5678', email: 'lab@ridgehospital.gh', address: 'Accra, Ghana', emergencyContact: false, services: ['Lab Tests', 'Blood Bank'], active: true, lastUpdated: '2023-09-20', notes: 'Specialized lab services' },
  ]);

  const [fastNotifications] = useState<FastResponseNotification[]>([
    { id: 1, title: 'Emergency Blood Shortage', message: 'Critical blood shortage in Accra region. All hospitals please conserve blood supplies.', recipientType: 'hospitals', channels: ['email', 'sms'], priority: 'critical', status: 'sent', sentDate: '2023-10-01', triggeredBy: 'System Admin', responseRequired: true, responses: [{ contact: 'Korle Bu Emergency', response: 'Acknowledged, implementing conservation measures', timestamp: '2023-10-01T10:30:00' }] },
    { id: 2, title: 'New COVID Variant Detected', message: 'New COVID-19 variant identified. Doctors please update protocols.', recipientType: 'doctors', channels: ['app', 'email'], priority: 'urgent', status: 'pending', triggeredBy: 'Health Ministry', responseRequired: false },
  ]);



  const [aiHealthRules] = useState<AIHealthRule[]>([
    { id: 1, condition: 'High Blood Pressure', score: 80, message: 'Monitor your blood pressure regularly' },
    { id: 2, condition: 'Normal', score: 100, message: 'Great job maintaining your health!' },
  ]);

  const [consultations] = useState<Consultation[]>([
    { id: 1, patientName: 'John Doe', doctorName: 'Dr. Smith', symptoms: 'Fever and cough', status: 'pending', dateRequested: '2023-10-01', requiresLabTest: true },
    { id: 2, patientName: 'Jane Smith', doctorName: 'Dr. Johnson', symptoms: 'Headache and dizziness', status: 'in_progress', dateRequested: '2023-10-02', requiresLabTest: false },
    { id: 3, patientName: 'Bob Johnson', doctorName: 'Dr. Smith', symptoms: 'Chest pain', status: 'completed', dateRequested: '2023-10-03', requiresLabTest: true },
  ]);

  const [insuranceClaims] = useState<InsuranceClaim[]>([
    { id: 1, userName: 'John Doe', claimType: 'medical', amount: 150, status: 'pending', dateSubmitted: '2023-10-01', description: 'Doctor consultation fee' },
    { id: 2, userName: 'Jane Smith', claimType: 'pharmacy', amount: 75, status: 'approved', dateSubmitted: '2023-10-02', description: 'Prescription medication', approvedAmount: 60 },
  ]);

  const [authorizedTests] = useState<AuthorizedTest[]>([
    { id: 1, testName: 'Complete Blood Count', insuranceCovered: true, coveragePercentage: 80, maxCoverageAmount: 40, requirements: ['Prescription required'], active: true, category: 'Blood Tests', description: 'Comprehensive blood analysis' },
    { id: 2, testName: 'Lipid Profile', insuranceCovered: true, coveragePercentage: 70, maxCoverageAmount: 50, requirements: ['Fasting required'], active: true, category: 'Blood Tests', description: 'Cholesterol and lipid analysis' },
    { id: 3, testName: 'Urine Analysis', insuranceCovered: true, coveragePercentage: 60, maxCoverageAmount: 30, requirements: ['Clean catch sample'], active: true, category: 'Urine Tests', description: 'Comprehensive urine examination' },
    { id: 4, testName: 'X-Ray Chest', insuranceCovered: false, coveragePercentage: 0, maxCoverageAmount: 0, requirements: ['Doctor referral'], active: false, category: 'Imaging', description: 'Chest X-ray examination' },
  ]);

  const [insurancePolicies] = useState<InsurancePolicy[]>([
    { id: 1, name: 'Basic Health Plan', type: 'individual', coveragePercentage: 70, deductible: 50, copay: 10, outOfPocketMax: 500, monthlyPremium: 25, description: 'Basic coverage with monthly contributions', active: true, enrolledUsers: 1250, createdDate: '2023-01-15', lastModified: '2023-09-01' },
    { id: 2, name: 'Premium Health Plan', type: 'individual', coveragePercentage: 90, deductible: 25, copay: 5, outOfPocketMax: 1000, monthlyPremium: 50, description: 'Comprehensive coverage with higher monthly contributions', active: true, enrolledUsers: 850, createdDate: '2023-02-01', lastModified: '2023-08-15' },
    { id: 3, name: 'Family Health Plan', type: 'family', coveragePercentage: 85, deductible: 40, copay: 12, outOfPocketMax: 1500, monthlyPremium: 75, description: 'Family coverage with monthly contributions', active: true, enrolledUsers: 320, createdDate: '2023-03-10', lastModified: '2023-07-20' },
    { id: 4, name: 'Corporate Health Plan', type: 'corporate', coveragePercentage: 95, deductible: 20, copay: 3, outOfPocketMax: 2000, monthlyPremium: 100, description: 'Comprehensive corporate coverage', active: false, enrolledUsers: 0, createdDate: '2023-04-05', lastModified: '2023-06-30' },
  ]);

  const [insurancePartners] = useState<InsurancePartner[]>([
    { id: 1, name: 'Ghana Health Insurance Service', companyType: 'insurance_provider', contactPerson: 'Dr. Sarah Mensah', email: 'sarah.mensah@ghis.gov.gh', phone: '+233 24 123 4567', address: 'Accra, Ghana', onboardingStatus: 'active', submittedDate: '2023-01-10', approvedDate: '2023-01-20', commissionRate: 8, policiesOffered: ['Basic Health Plan', 'Premium Health Plan'], documents: ['license.pdf', 'certification.pdf'], notes: 'Primary government insurance provider' },
    { id: 2, name: 'MediCare Insurance Ltd', companyType: 'insurance_provider', contactPerson: 'Mr. John Osei', email: 'john.osei@medicare.gh', phone: '+233 24 234 5678', address: 'Tema, Ghana', onboardingStatus: 'active', submittedDate: '2023-02-15', approvedDate: '2023-02-28', commissionRate: 6, policiesOffered: ['Family Health Plan'], documents: ['business_license.pdf', 'insurance_license.pdf'], notes: 'Private insurance provider specializing in family plans' },
    { id: 3, name: 'HealthGuard Brokers', companyType: 'broker', contactPerson: 'Ms. Ama Boateng', email: 'ama.boateng@healthguard.gh', phone: '+233 24 345 6789', address: 'Kumasi, Ghana', onboardingStatus: 'under_review', submittedDate: '2023-09-15', commissionRate: 4, policiesOffered: [], documents: ['broker_license.pdf', 'cv.pdf'], notes: 'Insurance brokerage firm seeking partnership' },
    { id: 4, name: 'ReAssure Ghana', companyType: 'reinsurance', contactPerson: 'Dr. Kwame Asante', email: 'kwame.asante@reassure.gh', phone: '+233 24 456 7890', address: 'Cape Coast, Ghana', onboardingStatus: 'pending', submittedDate: '2023-10-01', commissionRate: 3, policiesOffered: [], documents: ['reinsurance_license.pdf'], notes: 'Reinsurance company interested in risk sharing' },
    { id: 5, name: 'Unity Health Partners', companyType: 'insurance_provider', contactPerson: 'Mrs. Grace Addo', email: 'grace.addo@unityhealth.gh', phone: '+233 24 567 8901', address: 'Takoradi, Ghana', onboardingStatus: 'rejected', submittedDate: '2023-08-20', rejectionReason: 'Incomplete documentation', commissionRate: 5, policiesOffered: [], documents: ['partial_docs.pdf'], notes: 'Rejected due to missing required certifications' },
  ]);

  const [broadcastMessages] = useState<BroadcastMessage[]>([
    { id: 1, title: 'System Maintenance', message: 'Scheduled maintenance tonight', type: 'alert', targetAudience: 'all', channels: ['email'], sent: false },
    { id: 2, title: 'New Features Available', message: 'Check out our new telemedicine features', type: 'broadcast', targetAudience: 'patients', channels: ['email', 'sms'], sent: true, sentDate: '2023-10-01' },
  ]);

  const [automatedNotifications] = useState<AutomatedNotification[]>([
    { id: 1, trigger: 'Test results ready', message: 'Your lab test results are now available', channels: ['email', 'sms'], active: true, delayHours: 2 },
    { id: 2, trigger: 'Appointment reminder', message: 'Your appointment is in 24 hours', channels: ['email', 'sms'], active: true, delayHours: 24 },
  ]);

  const [complaints] = useState<Complaint[]>([
    { id: 1, userName: 'Alice Brown', complaintType: 'service', description: 'App not working properly', status: 'open', dateSubmitted: '2023-10-01', priority: 'high', doctorId: 1 },
    { id: 2, userName: 'Bob Johnson', complaintType: 'billing', description: 'Incorrect charge on invoice', status: 'resolved', dateSubmitted: '2023-09-28', priority: 'low' },
    { id: 3, userName: 'Charlie Wilson', complaintType: 'technical', description: 'Unable to upload documents', status: 'in_progress', dateSubmitted: '2023-09-25', priority: 'medium' },
  ]);

  const [disputes] = useState<Dispute[]>([
    { id: 1, userName: 'Alice Brown', disputeType: 'doctor-patient', description: 'Disagreement with diagnosis', status: 'open', dateSubmitted: '2023-10-01', involvedParty: 'Dr. Smith' },
    { id: 2, userName: 'Charlie Wilson', disputeType: 'lab-patient', description: 'Incorrect test results', status: 'in_progress', dateSubmitted: '2023-09-28', involvedParty: 'MediCare Lab', resolution: 'Under review by lab technician' },
  ]);









  // Action handlers
  const approveBooking = (id: number) => {
    setLabBookings(bookings =>
      bookings.map(booking =>
        booking.id === id ? { ...booking, status: 'approved' } : booking
      )
    );
  };

  const rejectBooking = (id: number) => {
    setLabBookings(bookings =>
      bookings.map(booking =>
        booking.id === id ? { ...booking, status: 'rejected' } : booking
      )
    );
  };

  const uploadResult = (id: number) => {
    setTestResults(results =>
      results.map(result =>
        result.id === id ? { ...result, status: 'uploaded', dateCompleted: new Date().toISOString().split('T')[0] } : result
      )
    );
  };

  const processPayment = (id: number) => {
    setPayments(payments =>
      payments.map(payment =>
        payment.id === id ? { ...payment, status: 'completed' } : payment
      )
    );
  };

  const initiateRefund = (id: number) => {
    const reason = prompt('Enter refund reason:');
    if (reason) {
      setPayments(payments =>
        payments.map(payment =>
          payment.id === id ? {
            ...payment,
            status: 'refunded',
            refundReason: reason,
            refundedAmount: payment.amount
          } : payment
        )
      );
    }
  };



  const manageUser = (id: number, action: 'edit' | 'delete') => {
    if (action === 'delete') {
      setUsers(users => users.filter(user => user.id !== id));
    } else {
      const user = users.find(u => u.id === id);
      if (user) {
        setEditingUser(user);
        setShowEditModal(true);
      }
    }
  };

  const approveUser = (id: number) => {
    setUsers(users =>
      users.map(user =>
        user.id === id ? { ...user, verified: true } : user
      )
    );
  };

  const banUser = (id: number) => {
    setUsers(users =>
      users.map(user =>
        user.id === id ? { ...user, blocked: true } : user
      )
    );
  };

  const resetPassword = (id: number) => {
    const newPassword = prompt('Enter new password for user:');
    if (newPassword) {
      alert(`Password reset for user ${id}. New password: ${newPassword}`);
      // In a real app, this would call an API to reset the password
    }
  };

  const saveUserEdit = (updatedUser: User) => {
    console.log('User edit saved:', updatedUser);
    setUsers(users =>
      users.map(user =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    setShowEditModal(false);
    setEditingUser(null);
  };

  const unbanUser = (id: number) => {
    setUsers(users =>
      users.map(user =>
        user.id === id ? { ...user, blocked: false } : user
      )
    );
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.category || newProduct.price <= 0) {
      alert('Please fill in all required fields with valid values.');
      return;
    }
    setPharmacyProducts([...pharmacyProducts, { ...newProduct, id: Date.now() }]);
    setNewProduct({ id: Date.now(), name: '', category: '', price: 0, stock: 0, prescriptionRequired: false, discount: 0, description: '', manufacturer: '', expiryDate: '' });
    setShowAddProductModal(false);
  };

  const editProduct = (product: PharmacyProduct) => {
    setEditingProduct(product);
    setShowEditProductModal(true);
  };

  const saveProductEdit = () => {
    if (!editingProduct) return;
    if (!editingProduct.name || !editingProduct.category || editingProduct.price <= 0) {
      alert('Please fill in all required fields with valid values.');
      return;
    }
    setPharmacyProducts(products =>
      products.map(p => p.id === editingProduct.id ? editingProduct : p)
    );
    setShowEditProductModal(false);
    setEditingProduct(null);
  };

  const deleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setPharmacyProducts(products => products.filter(p => p.id !== id));
    }
  };

  const updateProductStock = (id: number, newStock: number) => {
    if (newStock < 0) {
      alert('Stock cannot be negative.');
      return;
    }
    setPharmacyProducts(products =>
      products.map(p => p.id === id ? { ...p, stock: newStock } : p)
    );
  };

  const updateProductPrice = (id: number, newPrice: number) => {
    if (newPrice <= 0) {
      alert('Price must be greater than 0.');
      return;
    }
    setPharmacyProducts(products =>
      products.map(p => p.id === id ? { ...p, price: newPrice } : p)
    );
  };

  const addPartner = () => {
    setPharmacyPartners([...pharmacyPartners, { ...newPartner, id: Date.now() }]);
    setNewPartner({ id: Date.now(), name: '', location: '', contact: '', rating: 0, active: true, services: [], commission: 0 });
    setShowAddPartnerModal(false);
  };

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'doctors', label: 'Doctors', icon: '👨‍⚕️' },
    { id: 'consultations', label: 'Consultations', icon: '🩺' },
    { id: 'lab-tests', label: 'Lab Tests', icon: '🧪' },
    { id: 'bookings', label: 'Lab Bookings', icon: '📅' },
    { id: 'results', label: 'Test Results', icon: '📋' },
    { id: 'critical-alerts', label: 'Critical Alerts', icon: '🚨' },
    { id: 'hospital-contacts', label: 'Hospital Contacts', icon: '🏥' },
    { id: 'fast-notifications', label: 'Fast Notifications', icon: '📢' },
    { id: 'pharmacy', label: 'Pharmacy', icon: '💊' },
    { id: 'orders', label: 'Orders', icon: '📦' },
    { id: 'payments', label: 'Payments', icon: '💰' },
    { id: 'insurance', label: 'Insurance', icon: '🛡️' },
    { id: 'messaging', label: 'Messaging', icon: '💬' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'reports', label: 'Reports', icon: '📈' },
    { id: 'homepage-banners', label: 'Homepage Banners', icon: '🏠' },
    { id: 'app-settings', label: 'App Settings', icon: '⚙️' },
    { id: 'security-settings', label: 'Security Settings', icon: '🔒' },
    { id: 'api-keys', label: 'API Keys', icon: '🔑' },
    { id: 'role-permissions', label: 'Role Permissions', icon: '👤' },
    { id: 'support', label: 'Support', icon: '🆘' },
    { id: 'partner-payouts', label: 'Partner Payouts', icon: '💸' },
  ];

  const assignRider = (orderId: number, riderName: string) => {
    setOrders(orders =>
      orders.map(order =>
        order.id === orderId ? { ...order, rider: riderName, status: 'on_way' } : order
      )
    );
  };

  const updateOrderStatus = (orderId: number, newStatus: Order['status']) => {
    setOrders(orders =>
      orders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const renderOverview = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Dashboard Overview
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        <Card>
          <CardContent style={{ padding: '1.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#007bff' }}>{users.length}</h3>
            <p style={{ color: '#666' }}>Total Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ padding: '1.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#28a745' }}>{doctors.length}</h3>
            <p style={{ color: '#666' }}>Active Doctors</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ padding: '1.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffc107' }}>{labBookings.length}</h3>
            <p style={{ color: '#666' }}>Lab Bookings</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ padding: '1.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc3545' }}>₵{payments.reduce((sum, p) => sum + p.amount, 0)}</h3>
            <p style={{ color: '#666' }}>Total Revenue</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        User Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>
            Manage Users
          </h3>
          {users.map(user => (
            <div key={user.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{user.name}</strong> ({user.email}) - Role: {user.role}</p>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Verified: {user.verified ? 'Yes' : 'No'} | Blocked: {user.blocked ? 'Yes' : 'No'}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {!user.verified && (
                  <button
                    onClick={() => approveUser(user.id)}
                    style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                  >
                    Approve
                  </button>
                )}
                <button
                  onClick={() => user.blocked ? unbanUser(user.id) : banUser(user.id)}
                  style={{ backgroundColor: user.blocked ? '#ffc107' : '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  {user.blocked ? 'Unban' : 'Ban'}
                </button>
                <button
                  onClick={() => resetPassword(user.id)}
                  style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  Reset Password
                </button>
                <button
                  onClick={() => manageUser(user.id, 'edit')}
                  style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  Edit
                </button>
                <button
                  onClick={() => manageUser(user.id, 'delete')}
                  style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderDoctors = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Doctor Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745' }}>
            Registered Doctors
          </h3>
          {doctors.map(doctor => (
            <div key={doctor.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{doctor.name}</strong> - {doctor.specialization}</p>
              <p>Consultations: {doctor.consultations} | Rating: {doctor.rating}</p>
              <button
                onClick={() => alert(`Verifying ${doctor.name}`)}
                style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Verify
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderConsultations = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Consultation Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#17a2b8' }}>
            Manage Consultations
          </h3>
          {consultations.map(consultation => (
            <div key={consultation.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{consultation.patientName}</strong> with {consultation.doctorName}</p>
              <p>Symptoms: {consultation.symptoms} | Status: {consultation.status}</p>
              <p>Date Requested: {consultation.dateRequested} | Lab Test Required: {consultation.requiresLabTest ? 'Yes' : 'No'}</p>
              <button
                onClick={() => alert(`Viewing consultation ${consultation.id}`)}
                style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                View Details
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderLabTests = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Lab Test Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#17a2b8' }}>
            Available Lab Tests
          </h3>
          {labTests.map(test => (
            <div key={test.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{test.name}</strong> - Category: {test.category}</p>
              <p>Price: ₵{test.price} | Partner Lab: {test.partnerLab}</p>
              <button
                onClick={() => alert(`Editing ${test.name}`)}
                style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Edit
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderBookings = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Lab Test Bookings
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>
            Approve Lab Test Bookings
          </h3>
          {labBookings.filter(booking => booking.status === 'pending').map(booking => (
            <div key={booking.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{booking.testName}</strong> for {booking.userName} (Booked: {booking.dateBooked})</p>
              <button
                onClick={() => approveBooking(booking.id)}
                style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
              >
                Approve
              </button>
              <button
                onClick={() => rejectBooking(booking.id)}
                style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Reject
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderResults = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Test Results Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745' }}>
            Manage Test Results
          </h3>
          {testResults.filter(result => result.status === 'pending').map(result => (
            <div key={result.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{result.testName}</strong> for {result.userName}</p>
              <button
                onClick={() => uploadResult(result.id)}
                style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Upload Result
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderPharmacy = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Pharmacy Management
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffc107' }}>
              Pharmacy Products ({pharmacyProducts.length} total)
            </h3>
            {pharmacyProducts.map(product => (
              <div key={product.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <p><strong>{product.name}</strong> - {product.category}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Price: ₵{product.price} | Stock: {product.stock} | Prescription: {product.prescriptionRequired ? 'Required' : 'Not Required'}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Manufacturer: {product.manufacturer} | Expiry: {product.expiryDate}</p>
                <button
                  onClick={() => alert(`Editing ${product.name}`)}
                  style={{ backgroundColor: '#ffc107', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
                >
                  Edit
                </button>
                <button
                  onClick={() => setPharmacyProducts(products => products.filter(p => p.id !== product.id))}
                  style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            ))}
            <button
              onClick={() => setShowAddProductModal(true)}
              style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
            >
              Add New Product
            </button>
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#17a2b8' }}>
              Pharmacy Partners ({pharmacyPartners.length} total)
            </h3>
            {pharmacyPartners.map(partner => (
              <div key={partner.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <p><strong>{partner.name}</strong> - {partner.location}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Contact: {partner.contact} | Rating: {partner.rating}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Services: {partner.services.join(', ')} | Commission: {partner.commission}%</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  Status: <span style={{ color: partner.active ? '#28a745' : '#dc3545' }}>{partner.active ? 'Active' : 'Inactive'}</span>
                </p>
                <button
                  onClick={() => alert(`Editing ${partner.name}`)}
                  style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
                >
                  Edit
                </button>
                <button
                  onClick={() => setPharmacyPartners(partners => partners.map(p => p.id === partner.id ? { ...p, active: !p.active } : p))}
                  style={{ backgroundColor: partner.active ? '#ffc107' : '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  {partner.active ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            ))}
            <button
              onClick={() => alert('Adding new partner')}
              style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
            >
              Add New Partner
            </button>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#6f42c1' }}>
            Prescription Approvals ({prescriptionApprovals.length} total)
          </h3>
          {prescriptionApprovals.map(approval => (
            <div key={approval.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p><strong>{approval.userName}</strong> - {approval.productName}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Submitted: {approval.submittedDate}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    Status: <span style={{
                      color: approval.status === 'approved' ? '#28a745' :
                             approval.status === 'rejected' ? '#dc3545' : '#ffc107'
                    }}>{approval.status}</span>
                    {approval.approvedDate && ` | Approved: ${approval.approvedDate}`}
                    {approval.rejectionReason && ` | Reason: ${approval.rejectionReason}`}
                  </p>
                </div>
                <div>
                  {approval.status === 'pending' && (
                    <>
                      <button
                        onClick={() => setPrescriptionApprovals(approvals =>
                          approvals.map(a =>
                            a.id === approval.id ? { ...a, status: 'approved', approvedDate: new Date().toISOString().split('T')[0] } : a
                          )
                        )}
                        style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => {
                          const reason = prompt('Enter rejection reason:');
                          if (reason) {
                            setPrescriptionApprovals(approvals =>
                              approvals.map(a =>
                                a.id === approval.id ? { ...a, status: 'rejected', rejectionReason: reason } : a
                              )
                            );
                          }
                        }}
                        style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                      >
                        Reject
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => alert(`Viewing prescription for ${approval.userName}`)}
                    style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginLeft: '0.5rem' }}
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderOrders = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Order Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#6f42c1' }}>
            Pharmacy Orders ({orders.length} total)
          </h3>
          {orders.map(order => (
            <div key={order.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <div>
                  <p><strong>{order.userName}</strong> - Order #{order.id}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Items: {order.items.join(', ')}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Total: ₵{order.total} | Date: {order.date}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Address: {order.deliveryAddress}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    Estimated Delivery: {order.estimatedDelivery} |
                    Prescription: {order.prescriptionRequired ? 'Required' : 'Not Required'} |
                    Insurance: {order.insuranceCovered ? 'Covered' : 'Not Covered'}
                  </p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    Status: <span style={{
                      color: order.status === 'delivered' ? '#28a745' :
                             order.status === 'on_way' ? '#007bff' :
                             order.status === 'packed' ? '#ffc107' :
                             order.status === 'cancelled' ? '#dc3545' : '#6c757d'
                    }}>{order.status}</span>
                    {order.rider && ` | Rider: ${order.rider}`}
                  </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {order.status === 'pending' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'packed')}
                      style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      Pack Order
                    </button>
                  )}
                  {order.status === 'packed' && !order.rider && (
                    <select
                      onChange={(e) => {
                        if (e.target.value) {
                          assignRider(order.id, e.target.value);
                          e.target.value = '';
                        }
                      }}
                      style={{ padding: '0.25rem', borderRadius: '0.25rem', border: '1px solid #ddd' }}
                      defaultValue=""
                    >
                      <option value="" disabled>Assign Rider</option>
                      {deliveryRiders.filter(rider => rider.status === 'available').map(rider => (
                        <option key={rider.id} value={rider.name}>{rider.name} ({rider.vehicleType})</option>
                      ))}
                    </select>
                  )}
                  {order.status === 'on_way' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'delivered')}
                      style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      Mark Delivered
                    </button>
                  )}
                  {order.status !== 'cancelled' && order.status !== 'delivered' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'cancelled')}
                      style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      Cancel Order
                    </button>
                  )}
                  <button
                    onClick={() => alert(`Viewing details for order ${order.id}`)}
                    style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderPayments = () => {
    const filteredPayments = payments.filter(payment => {
      const matchesStatus = paymentFilter === 'all' || payment.status === paymentFilter;
      const matchesSearch = payment.userName.toLowerCase().includes(paymentSearch.toLowerCase()) ||
                           payment.description?.toLowerCase().includes(paymentSearch.toLowerCase()) ||
                           payment.transactionId?.toLowerCase().includes(paymentSearch.toLowerCase());
      return matchesStatus && matchesSearch;
    });

    return (
      <div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
          Payment Management
        </h2>

        {/* Filters and Search */}
        <Card style={{ marginBottom: '1.5rem' }}>
          <CardContent style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div>
                <label style={{ marginRight: '0.5rem', fontWeight: 'bold' }}>Filter by Status:</label>
                <select
                  value={paymentFilter}
                  onChange={(e) => setPaymentFilter(e.target.value)}
                  style={{ padding: '0.25rem', borderRadius: '0.25rem', border: '1px solid #ddd' }}
                >
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="refunded">Refunded</option>
                </select>
              </div>
              <div>
                <label style={{ marginRight: '0.5rem', fontWeight: 'bold' }}>Search:</label>
                <input
                  type="text"
                  placeholder="Search payments..."
                  value={paymentSearch}
                  onChange={(e) => setPaymentSearch(e.target.value)}
                  style={{ padding: '0.25rem', borderRadius: '0.25rem', border: '1px solid #ddd', minWidth: '200px' }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Gateway Configuration */}
        <Card style={{ marginBottom: '1.5rem' }}>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>
              Payment Gateway Configuration
            </h3>
            {paymentGateways.map(gateway => (
              <div key={gateway.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{gateway.name}</strong> - Status: <span style={{ color: gateway.status === 'active' ? '#28a745' : gateway.status === 'maintenance' ? '#ffc107' : '#dc3545' }}>{gateway.status}</span>
                  </div>
                  <button
                    onClick={() => alert(`Configuring ${gateway.name}`)}
                    style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                  >
                    Configure
                  </button>
                </div>
                <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#666' }}>
                  Fees: {gateway.config.fees}% | Networks: {gateway.config.networks?.join(', ') || 'N/A'}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Payments List */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#e83e8c' }}>
              Transaction History ({filteredPayments.length} payments)
            </h3>
            {filteredPayments.map((payment: Payment) => (
              <div key={payment.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p><strong>{payment.userName}</strong> - ₵{payment.amount} ({payment.method})</p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      Date: {payment.date} | Status: <span style={{
                        color: payment.status === 'completed' ? '#28a745' :
                               payment.status === 'refunded' ? '#dc3545' : '#ffc107'
                      }}>{payment.status}</span>
                    </p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      Description: {payment.description} | Transaction ID: {payment.transactionId || 'N/A'}
                    </p>
                    {payment.refundReason && (
                      <p style={{ fontSize: '0.9rem', color: '#dc3545' }}>
                        Refund Reason: {payment.refundReason} | Refunded: ₵{payment.refundedAmount}
                      </p>
                    )}
                  </div>
                  <div>
                    {payment.status === 'pending' && (
                      <button
                        onClick={() => processPayment(payment.id)}
                        style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
                      >
                        Process
                      </button>
                    )}
                    {payment.status === 'completed' && (
                      <button
                        onClick={() => initiateRefund(payment.id)}
                        style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
                      >
                        Refund
                      </button>
                    )}
                    <button
                      onClick={() => alert(`Viewing details for payment ${payment.id}`)}
                      style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderInsurance = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Insurance Management
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>
              Insurance Claims ({insuranceClaims.length} total)
            </h3>
            {insuranceClaims.map(claim => (
              <div key={claim.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <p><strong>{claim.userName}</strong> - {claim.claimType} - ₵{claim.amount}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Status: <span style={{
                  color: claim.status === 'approved' ? '#28a745' :
                         claim.status === 'rejected' ? '#dc3545' :
                         claim.status === 'paid' ? '#007bff' : '#ffc107'
                }}>{claim.status}</span> | Submitted: {claim.dateSubmitted}</p>
                {claim.description && <p style={{ fontSize: '0.9rem', color: '#666' }}>Description: {claim.description}</p>}
                {claim.approvedAmount && <p style={{ fontSize: '0.9rem', color: '#28a745' }}>Approved: ₵{claim.approvedAmount}</p>}
                {claim.rejectionReason && <p style={{ fontSize: '0.9rem', color: '#dc3545' }}>Reason: {claim.rejectionReason}</p>}
                <button
                  onClick={() => alert(`Processing claim ${claim.id}`)}
                  style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  Process Claim
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745' }}>
              Authorized Tests ({authorizedTests.length} total)
            </h3>
            {authorizedTests.map(test => (
              <div key={test.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <p><strong>{test.testName}</strong> - {test.category}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  Coverage: {test.coveragePercentage}% | Max: ₵{test.maxCoverageAmount} |
                  Status: <span style={{ color: test.active ? '#28a745' : '#dc3545' }}>{test.active ? 'Active' : 'Inactive'}</span>
                </p>
                {test.description && <p style={{ fontSize: '0.9rem', color: '#666' }}>{test.description}</p>}
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Requirements: {test.requirements.join(', ')}</p>
                <button
                  onClick={() => alert(`Editing test ${test.id}`)}
                  style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  Edit
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#ffc107' }}>
              Insurance Policies ({insurancePolicies.length} total)
            </h3>
            {insurancePolicies.map(policy => (
              <div key={policy.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <p><strong>{policy.name}</strong> - {policy.type}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  Coverage: {policy.coveragePercentage}% | Premium: ₵{policy.monthlyPremium}/month |
                  Status: <span style={{ color: policy.active ? '#28a745' : '#dc3545' }}>{policy.active ? 'Active' : 'Inactive'}</span>
                </p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Enrolled Users: {policy.enrolledUsers} | Deductible: ₵{policy.deductible}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Out-of-pocket Max: ₵{policy.outOfPocketMax} | Copay: ₵{policy.copay}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Created: {policy.createdDate} | Modified: {policy.lastModified}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>{policy.description}</p>
                <button
                  onClick={() => alert(`Editing policy ${policy.id}`)}
                  style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  Edit
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#6f42c1' }}>
              Insurance Partners ({insurancePartners.length} total)
            </h3>
            {insurancePartners.map(partner => (
              <div key={partner.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <p><strong>{partner.name}</strong> - {partner.companyType}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>
                  Status: <span style={{
                    color: partner.onboardingStatus === 'active' ? '#28a745' :
                           partner.onboardingStatus === 'approved' ? '#007bff' :
                           partner.onboardingStatus === 'under_review' ? '#ffc107' :
                           partner.onboardingStatus === 'rejected' ? '#dc3545' : '#6c757d'
                  }}>{partner.onboardingStatus}</span> | Commission: {partner.commissionRate}%
                </p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Contact: {partner.contactPerson} - {partner.email}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Phone: {partner.phone} | Address: {partner.address}</p>
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Submitted: {partner.submittedDate}</p>
                {partner.approvedDate && <p style={{ fontSize: '0.9rem', color: '#28a745' }}>Approved: {partner.approvedDate}</p>}
                {partner.rejectionReason && <p style={{ fontSize: '0.9rem', color: '#dc3545' }}>Rejection: {partner.rejectionReason}</p>}
                <p style={{ fontSize: '0.9rem', color: '#666' }}>Policies: {partner.policiesOffered.join(', ')}</p>
                {partner.notes && <p style={{ fontSize: '0.9rem', color: '#666' }}>Notes: {partner.notes}</p>}
                <button
                  onClick={() => alert(`Managing partner ${partner.id}`)}
                  style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                >
                  Manage
                </button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderMessaging = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Broadcast Messaging
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#6f42c1' }}>
            Manage Broadcast Messages
          </h3>
          {broadcastMessages.map(message => (
            <div key={message.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{message.title}</strong> - Type: {message.type}</p>
              <p>Audience: {message.targetAudience} | Channels: {message.channels.join(', ')}</p>
              <p>Sent: {message.sent ? 'Yes' : 'No'}</p>
              <button
                onClick={() => alert(`Sending message ${message.id}`)}
                style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
              >
                Send
              </button>
              <button
                onClick={() => alert(`Editing message ${message.id}`)}
                style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Edit
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderNotifications = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Automated Notifications
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fd7e14' }}>
            Manage Automated Notifications
          </h3>
          {automatedNotifications.map(notification => (
            <div key={notification.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{notification.trigger}</strong></p>
              <p>Channels: {notification.channels.join(', ')} | Delay: {notification.delayHours} hours</p>
              <p>Active: {notification.active ? 'Yes' : 'No'}</p>
              <button
                onClick={() => alert(`Editing notification ${notification.id}`)}
                style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Edit
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderReports = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Reports & Analytics
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fd7e14' }}>
            Available Reports
          </h3>
          {reports.map(report => (
            <div key={report.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{report.title}</strong> - Type: {report.type}</p>
              <button
                onClick={() => alert(`Viewing ${report.title}`)}
                style={{ backgroundColor: '#fd7e14', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                View Report
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        System Settings
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#dc3545' }}>
            AI Health Rules
          </h3>
          {aiHealthRules.map(rule => (
            <div key={rule.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{rule.condition}</strong> - Score: {rule.score}</p>
              <p>{rule.message}</p>
              <button
                onClick={() => alert(`Editing rule ${rule.id}`)}
                style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Edit Rule
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderSupport = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Support & Helpdesk
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#17a2b8' }}>
            Support Tickets
          </h3>
          {supportTickets.map(ticket => (
            <div key={ticket.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <p><strong>{ticket.userName}</strong> - Issue: {ticket.issue}</p>
              <p>Status: {ticket.status} | Priority: {ticket.priority}</p>
              <button
                onClick={() => alert(`Resolving ticket ${ticket.id}`)}
                style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Resolve
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderCriticalAlerts = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Critical Lab Alerts
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#dc3545' }}>
            Manage Critical Alerts ({criticalAlerts.length} total)
          </h3>
          {criticalAlerts.map(alertItem => (
            <div key={alertItem.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p><strong>{alertItem.testName}</strong> - {alertItem.patientName}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    Alert Type: <span style={{ color: alertItem.alertType === 'critical' ? '#dc3545' : alertItem.alertType === 'urgent' ? '#fd7e14' : '#ffc107' }}>{alertItem.alertType}</span> |
                    Priority: <span style={{ color: alertItem.priority === 'high' ? '#dc3545' : alertItem.priority === 'medium' ? '#fd7e14' : '#ffc107' }}>{alertItem.priority}</span>
                  </p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Value: {alertItem.value} | Normal Range: {alertItem.normalRange}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Lab Technician: {alertItem.labTechnician} | Status: <span style={{
                    color: alertItem.status === 'active' ? '#dc3545' :
                           alertItem.status === 'acknowledged' ? '#ffc107' : '#28a745'
                  }}>{alertItem.status}</span></p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Triggered: {alertItem.dateTriggered}</p>
                  {alertItem.notes && <p style={{ fontSize: '0.9rem', color: '#666' }}>Notes: {alertItem.notes}</p>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {alertItem.status === 'active' && (
                    <button
                      onClick={() => alert(`Acknowledging alert ${alertItem.id}`)}
                      style={{ backgroundColor: '#ffc107', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      Acknowledge
                    </button>
                  )}
                  {alertItem.status === 'acknowledged' && (
                    <button
                      onClick={() => alert(`Resolving alert ${alertItem.id}`)}
                      style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      Resolve
                    </button>
                  )}
                  <button
                    onClick={() => alert(`Viewing details for alert ${alertItem.id}`)}
                    style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderHospitalContacts = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Hospital Contacts
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#28a745' }}>
            Manage Hospital Contacts ({hospitalContacts.length} total)
          </h3>
          {hospitalContacts.map(contact => (
            <div key={contact.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p><strong>{contact.hospitalName}</strong> - {contact.department}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Contact: {contact.contactPerson} | Phone: {contact.phone} | Email: {contact.email}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Address: {contact.address}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    Emergency Contact: {contact.emergencyContact ? 'Yes' : 'No'} |
                    Status: <span style={{ color: contact.active ? '#28a745' : '#dc3545' }}>{contact.active ? 'Active' : 'Inactive'}</span>
                  </p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Services: {contact.services.join(', ')}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Last Updated: {contact.lastUpdated}</p>
                  {contact.notes && <p style={{ fontSize: '0.9rem', color: '#666' }}>Notes: {contact.notes}</p>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <button
                    onClick={() => alert(`Editing contact ${contact.id}`)}
                    style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => alert(`Toggling active status for ${contact.id}`)}
                    style={{ backgroundColor: contact.active ? '#ffc107' : '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                  >
                    {contact.active ? 'Deactivate' : 'Activate'}
                  </button>
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={() => alert('Adding new hospital contact')}
            style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
          >
            Add New Contact
          </button>
        </CardContent>
      </Card>
    </div>
  );

  const renderFastNotifications = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Fast Response Notifications
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#e83e8c' }}>
            Manage Fast Notifications ({fastNotifications.length} total)
          </h3>
          {fastNotifications.map(notification => (
            <div key={notification.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p><strong>{notification.title}</strong></p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>{notification.message}</p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    Recipient: {notification.recipientType} | Channels: {notification.channels.join(', ')} |
                    Priority: <span style={{
                      color: notification.priority === 'critical' ? '#dc3545' :
                             notification.priority === 'urgent' ? '#fd7e14' : '#ffc107'
                    }}>{notification.priority}</span>
                  </p>
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>
                    Status: <span style={{
                      color: notification.status === 'sent' ? '#28a745' :
                             notification.status === 'pending' ? '#ffc107' : '#dc3545'
                    }}>{notification.status}</span> | Triggered By: {notification.triggeredBy}
                  </p>
                  {notification.sentDate && <p style={{ fontSize: '0.9rem', color: '#666' }}>Sent: {notification.sentDate}</p>}
                  <p style={{ fontSize: '0.9rem', color: '#666' }}>Response Required: {notification.responseRequired ? 'Yes' : 'No'}</p>
                  {notification.responses && notification.responses.length > 0 && (
                    <div style={{ marginTop: '0.5rem' }}>
                      <p style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#666' }}>Responses:</p>
                      {notification.responses.map((response, index) => (
                        <p key={index} style={{ fontSize: '0.8rem', color: '#666', marginLeft: '1rem' }}>
                          {response.contact}: {response.response} ({response.timestamp})
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {notification.status === 'pending' && (
                    <button
                      onClick={() => alert(`Sending notification ${notification.id}`)}
                      style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      Send
                    </button>
                  )}
                  <button
                    onClick={() => alert(`Editing notification ${notification.id}`)}
                    style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                  >
                    Edit
                  </button>
                  {notification.responseRequired && (
                    <button
                      onClick={() => alert(`Viewing responses for ${notification.id}`)}
                      style={{ backgroundColor: '#6f42c1', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      View Responses
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={() => alert('Creating new fast notification')}
            style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
          >
            Create New Notification
          </button>
        </CardContent>
      </Card>
    </div>
  );

  const renderPartnerPayouts = () => {
    const filteredPayouts = partnerPayouts.filter(payout => {
      const matchesStatus = payoutFilter === 'all' || payout.status === payoutFilter;
      const matchesSearch = payout.partnerName.toLowerCase().includes(payoutSearch.toLowerCase()) ||
                           payout.partnerType.toLowerCase().includes(payoutSearch.toLowerCase()) ||
                           payout.transactionId?.toLowerCase().includes(payoutSearch.toLowerCase());
      return matchesStatus && matchesSearch;
    });

    return (
      <div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
          Partner Payout Management
        </h2>

        {/* Filters and Search */}
        <Card style={{ marginBottom: '1.5rem' }}>
          <CardContent style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div>
                <label style={{ marginRight: '0.5rem', fontWeight: 'bold' }}>Filter by Status:</label>
                <select
                  value={payoutFilter}
                  onChange={(e) => setPayoutFilter(e.target.value)}
                  style={{ padding: '0.25rem', borderRadius: '0.25rem', border: '1px solid #ddd' }}
                >
                  <option value="all">All</option>
                  <option value="pending">Pending</option>
                  <option value="processed">Processed</option>
                  <option value="paid">Paid</option>
                </select>
              </div>
              <div>
                <label style={{ marginRight: '0.5rem', fontWeight: 'bold' }}>Search:</label>
                <input
                  type="text"
                  placeholder="Search payouts..."
                  value={payoutSearch}
                  onChange={(e) => setPayoutSearch(e.target.value)}
                  style={{ padding: '0.25rem', borderRadius: '0.25rem', border: '1px solid #ddd', minWidth: '200px' }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payouts List */}
        <Card>
          <CardContent style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#e83e8c' }}>
              Partner Payouts ({filteredPayouts.length} total)
            </h3>
            {filteredPayouts.map((payout: PartnerPayout) => (
              <div key={payout.id} style={{ marginBottom: '1rem', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p><strong>{payout.partnerName}</strong> - {payout.partnerType}</p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      Amount: ₵{payout.amount} | Period: {payout.period} | Date: {payout.date}
                    </p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      Status: <span style={{
                        color: payout.status === 'paid' ? '#28a745' :
                               payout.status === 'processed' ? '#007bff' : '#ffc107'
                      }}>{payout.status}</span>
                      {payout.transactionId && ` | Transaction ID: ${payout.transactionId}`}
                    </p>
                  </div>
                  <div>
                    {payout.status === 'pending' && (
                      <button
                        onClick={() => setPartnerPayouts(payouts =>
                          payouts.map(p =>
                            p.id === payout.id ? { ...p, status: 'processed' } : p
                          )
                        )}
                        style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
                      >
                        Process
                      </button>
                    )}
                    {payout.status === 'processed' && (
                      <button
                        onClick={() => setPartnerPayouts(payouts =>
                          payouts.map(p =>
                            p.id === payout.id ? { ...p, status: 'paid', transactionId: `PAY-${Date.now()}` } : p
                          )
                        )}
                        style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', marginRight: '0.5rem' }}
                      >
                        Mark Paid
                      </button>
                    )}
                    <button
                      onClick={() => alert(`Viewing details for payout ${payout.id}`)}
                      style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer' }}
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderHomepageBanners = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Homepage Banners Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#007bff' }}>
            Manage Homepage Banners
          </h3>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Configure banners displayed on the homepage for promotions and announcements.</p>
          <button
            onClick={() => alert('Adding new banner')}
            style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
          >
            Add New Banner
          </button>
        </CardContent>
      </Card>
    </div>
  );

  const renderAppSettings = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        App Settings
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#17a2b8' }}>
            General App Configuration
          </h3>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Configure general application settings such as theme, language, and notifications.</p>
          <button
            onClick={() => alert('Editing app settings')}
            style={{ backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
          >
            Edit Settings
          </button>
        </CardContent>
      </Card>
    </div>
  );

  const renderSecuritySettings = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Security Settings
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#dc3545' }}>
            Security Configuration
          </h3>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Manage security settings including password policies, two-factor authentication, and access controls.</p>
          <button
            onClick={() => alert('Configuring security settings')}
            style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
          >
            Configure Security
          </button>
        </CardContent>
      </Card>
    </div>
  );

  const renderApiKeys = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        API Keys Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#6f42c1' }}>
            Manage API Keys
          </h3>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Generate, manage, and revoke API keys for third-party integrations.</p>
          <button
            onClick={() => alert('Generating new API key')}
            style={{ backgroundColor: '#6f42c1', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
          >
            Generate New Key
          </button>
        </CardContent>
      </Card>
    </div>
  );

  const renderRolePermissions = () => (
    <div>
      <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2c3e50' }}>
        Role Permissions Management
      </h2>
      <Card>
        <CardContent style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#fd7e14' }}>
            Manage User Roles and Permissions
          </h3>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Define and assign roles and permissions for different user types in the system.</p>
          <button
            onClick={() => alert('Editing role permissions')}
            style={{ backgroundColor: '#fd7e14', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
          >
            Edit Roles
          </button>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'overview': return renderOverview();
      case 'users': return renderUsers();
      case 'doctors': return renderDoctors();
      case 'consultations': return renderConsultations();
      case 'lab-tests': return renderLabTests();
      case 'bookings': return renderBookings();
      case 'results': return renderResults();
      case 'critical-alerts': return renderCriticalAlerts();
      case 'hospital-contacts': return renderHospitalContacts();
      case 'fast-notifications': return renderFastNotifications();
      case 'pharmacy': return renderPharmacy();
      case 'orders': return renderOrders();
      case 'payments': return renderPayments();
      case 'insurance': return renderInsurance();
      case 'messaging': return renderMessaging();
      case 'notifications': return renderNotifications();
      case 'reports': return renderReports();
      case 'homepage-banners': return renderHomepageBanners();
      case 'app-settings': return renderAppSettings();
      case 'security-settings': return renderSecuritySettings();
      case 'api-keys': return renderApiKeys();
      case 'role-permissions': return renderRolePermissions();
      case 'support': return renderSupport();
      case 'partner-payouts': return renderPartnerPayouts();
      default: return renderOverview();
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f6f8fb' }}>
      {/* Sidebar */}
      <div style={{
        width: '250px',
        backgroundColor: 'white',
        borderRight: '1px solid #e2e8f0',
        padding: '1rem 0',
        position: 'fixed',
        height: '100vh',
        overflowY: 'auto'
      }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem', color: '#2c3e50' }}>
          Admin Panel
        </h1>
        <nav>
          {sidebarItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                padding: '0.75rem 1rem',
                border: 'none',
                backgroundColor: activeSection === item.id ? '#e2e8f0' : 'transparent',
                color: activeSection === item.id ? '#2c3e50' : '#666',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: activeSection === item.id ? '600' : '400',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ marginRight: '0.75rem', fontSize: '1.1rem' }}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: '250px', padding: '2rem' }}>
        {renderContent()}
      </div>

      {/* Add Product Modal */}
      {showAddProductModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '0.5rem',
            width: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Add New Product</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="text"
                placeholder="Category"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="number"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="number"
                placeholder="Stock"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={newProduct.prescriptionRequired}
                  onChange={(e) => setNewProduct({ ...newProduct, prescriptionRequired: e.target.checked })}
                />
                Prescription Required
              </label>
              <input
                type="number"
                placeholder="Discount (%)"
                value={newProduct.discount}
                onChange={(e) => setNewProduct({ ...newProduct, discount: parseFloat(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <textarea
                placeholder="Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem', minHeight: '60px' }}
              />
              <input
                type="text"
                placeholder="Manufacturer"
                value={newProduct.manufacturer}
                onChange={(e) => setNewProduct({ ...newProduct, manufacturer: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="date"
                placeholder="Expiry Date"
                value={newProduct.expiryDate}
                onChange={(e) => setNewProduct({ ...newProduct, expiryDate: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button
                onClick={addProduct}
                style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Add Product
              </button>
              <button
                onClick={() => setShowAddProductModal(false)}
                style={{ backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {showEditProductModal && editingProduct && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '0.5rem',
            width: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Edit Product</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Product Name"
                value={editingProduct.name}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="text"
                placeholder="Category"
                value={editingProduct.category}
                onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="number"
                placeholder="Price"
                value={editingProduct.price}
                onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="number"
                placeholder="Stock"
                value={editingProduct.stock}
                onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={editingProduct.prescriptionRequired}
                  onChange={(e) => setEditingProduct({ ...editingProduct, prescriptionRequired: e.target.checked })}
                />
                Prescription Required
              </label>
              <input
                type="number"
                placeholder="Discount (%)"
                value={editingProduct.discount}
                onChange={(e) => setEditingProduct({ ...editingProduct, discount: parseFloat(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <textarea
                placeholder="Description"
                value={editingProduct.description}
                onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem', minHeight: '60px' }}
              />
              <input
                type="text"
                placeholder="Manufacturer"
                value={editingProduct.manufacturer}
                onChange={(e) => setEditingProduct({ ...editingProduct, manufacturer: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="date"
                placeholder="Expiry Date"
                value={editingProduct.expiryDate}
                onChange={(e) => setEditingProduct({ ...editingProduct, expiryDate: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button
                onClick={saveProductEdit}
                style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setShowEditProductModal(false);
                  setEditingProduct(null);
                }}
                style={{ backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Partner Modal */}
      {showAddPartnerModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '0.5rem',
            width: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Add New Partner</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Partner Name"
                value={newPartner.name}
                onChange={(e) => setNewPartner({ ...newPartner, name: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="text"
                placeholder="Location"
                value={newPartner.location}
                onChange={(e) => setNewPartner({ ...newPartner, location: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="text"
                placeholder="Contact"
                value={newPartner.contact}
                onChange={(e) => setNewPartner({ ...newPartner, contact: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="number"
                placeholder="Rating"
                value={newPartner.rating}
                onChange={(e) => setNewPartner({ ...newPartner, rating: parseFloat(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
                min="0"
                max="5"
                step="0.1"
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={newPartner.active}
                  onChange={(e) => setNewPartner({ ...newPartner, active: e.target.checked })}
                />
                Active
              </label>
              <input
                type="text"
                placeholder="Services (comma-separated)"
                value={newPartner.services.join(', ')}
                onChange={(e) => setNewPartner({ ...newPartner, services: e.target.value.split(',').map(s => s.trim()) })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="number"
                placeholder="Commission (%)"
                value={newPartner.commission}
                onChange={(e) => setNewPartner({ ...newPartner, commission: parseFloat(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button
                onClick={addPartner}
                style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Add Partner
              </button>
              <button
                onClick={() => setShowAddPartnerModal(false)}
                style={{ backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Partner Modal */}
      {showEditPartnerModal && editingPartner && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '0.5rem',
            width: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Edit Partner</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <input
                type="text"
                placeholder="Partner Name"
                value={editingPartner.name}
                onChange={(e) => setEditingPartner({ ...editingPartner, name: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="text"
                placeholder="Location"
                value={editingPartner.location}
                onChange={(e) => setEditingPartner({ ...editingPartner, location: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="text"
                placeholder="Contact"
                value={editingPartner.contact}
                onChange={(e) => setEditingPartner({ ...editingPartner, contact: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="number"
                placeholder="Rating"
                value={editingPartner.rating}
                onChange={(e) => setEditingPartner({ ...editingPartner, rating: parseFloat(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
                min="0"
                max="5"
                step="0.1"
              />
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <input
                  type="checkbox"
                  checked={editingPartner.active}
                  onChange={(e) => setEditingPartner({ ...editingPartner, active: e.target.checked })}
                />
                Active
              </label>
              <input
                type="text"
                placeholder="Services (comma-separated)"
                value={editingPartner.services.join(', ')}
                onChange={(e) => setEditingPartner({ ...editingPartner, services: e.target.value.split(',').map(s => s.trim()) })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
              <input
                type="number"
                placeholder="Commission (%)"
                value={editingPartner.commission}
                onChange={(e) => setEditingPartner({ ...editingPartner, commission: parseFloat(e.target.value) || 0 })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '0.25rem' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              <button
                onClick={() => {
                  // Save logic for editing partner
                  setPharmacyPartners(partners =>
                    partners.map(p => p.id === editingPartner.id ? editingPartner : p)
                  );
                  setShowEditPartnerModal(false);
                  setEditingPartner(null);
                }}
                style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setShowEditPartnerModal(false);
                  setEditingPartner(null);
                }}
                style={{ backgroundColor: '#6c757d', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '0.25rem', cursor: 'pointer' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
