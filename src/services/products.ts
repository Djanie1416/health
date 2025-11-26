import type { Product } from '../components/epharmacy/ProductCard'

// Centralized mock product catalog for E-Pharmacy
const catalog: Product[] = [
  { id: '1', name: 'Paracetamol 500mg', price: '₵15.00', pharmacies: ['PharmaPlus - ₵15.00','MediCare - ₵16.50','HealthHub - ₵14.80'], substitutes: ['Ibuprofen 400mg','Aspirin 300mg'], description: 'Fast-acting pain relief for headaches and fever', rating: 4.4 },
  { id: '2', name: 'Amoxicillin 500mg', price: '₵25.00', pharmacies: ['PharmaPlus - ₵25.00','MediCare - ₵26.00','HealthHub - ₵24.50'], substitutes: ['Cephalexin 500mg','Azithromycin 500mg'], description: 'Broad-spectrum antibiotic for bacterial infections', rating: 4.2 },
  { id: '3', name: 'Omeprazole 20mg', price: '₵18.00', pharmacies: ['PharmaPlus - ₵18.00','MediCare - ₵19.00','HealthHub - ₵17.50'], substitutes: ['Pantoprazole 20mg','Lansoprazole 15mg'], description: 'Proton-pump inhibitor for acid reflux and GERD', rating: 4.0 },
  { id: '4', name: 'Metformin 500mg', price: '₵12.00', pharmacies: ['PharmaPlus - ₵12.00','MediCare - ₵13.00','HealthHub - ₵11.80'], substitutes: ['Glipizide 5mg','Sitagliptin 50mg'], description: 'Oral medication to help manage blood glucose', rating: 4.5 },
  { id: '5', name: 'Amlodipine 5mg', price: '₵20.00', pharmacies: ['PharmaPlus - ₵20.00','MediCare - ₵21.00','HealthHub - ₵19.50'], substitutes: ['Lisinopril 10mg','Losartan 50mg'], description: 'Calcium-channel blocker for treating high blood pressure', rating: 4.3 },
  { id: '6', name: 'Simvastatin 20mg', price: '₵22.00', pharmacies: ['PharmaPlus - ₵22.00','MediCare - ₵23.00','HealthHub - ₵21.50'], substitutes: ['Atorvastatin 10mg','Pravastatin 20mg'], description: 'Statin medication for cholesterol control', rating: 4.1 }
]

export async function getProducts(delay = 200): Promise<Product[]> {
  // Simulate network delay
  await new Promise((res) => setTimeout(res, delay))
  return catalog
}

export function findProductById(id: string): Product | undefined {
  return catalog.find(p => p.id === id)
}

export default catalog
