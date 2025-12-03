export interface InsuranceScheme {
  id: string;
  name: string;
  type: 'monthly-contribution' | 'deduction';
  coveragePercentage: number;
  deductible: number;
  copay: number;
  outOfPocketMax: number;
  monthlyAmount: number; // Monthly contribution or deduction amount
  description: string;
}

export interface InsuranceCoverage {
  covered: boolean;
  coveragePercentage: number; // 0-100, e.g., 80 for 80% covered
  deductible: number; // amount in currency units
  copay: number; // fixed copay amount
  outOfPocketMax: number; // maximum out-of-pocket for the year
  status: 'covered' | 'partial' | 'not-covered';
  scheme?: InsuranceScheme;
}

export interface InsuranceCheckResult {
  drugId: string;
  coverage: InsuranceCoverage;
  error?: string;
}

// Available insurance schemes
export const availableSchemes: InsuranceScheme[] = [
  {
    id: 'basic',
    name: 'Basic Health Plan',
    type: 'monthly-contribution',
    coveragePercentage: 70,
    deductible: 50,
    copay: 10,
    outOfPocketMax: 500,
    monthlyAmount: 25,
    description: 'Basic coverage with monthly contributions'
  },
  {
    id: 'premium',
    name: 'Premium Health Plan',
    type: 'monthly-contribution',
    coveragePercentage: 90,
    deductible: 25,
    copay: 5,
    outOfPocketMax: 1000,
    monthlyAmount: 50,
    description: 'Comprehensive coverage with higher monthly contributions'
  },
  {
    id: 'deduction-plan',
    name: 'Salary Deduction Plan',
    type: 'deduction',
    coveragePercentage: 80,
    deductible: 30,
    copay: 8,
    outOfPocketMax: 750,
    monthlyAmount: 40,
    description: 'Coverage through salary deductions'
  },
  {
    id: 'family-plan',
    name: 'Family Health Plan',
    type: 'monthly-contribution',
    coveragePercentage: 85,
    deductible: 40,
    copay: 12,
    outOfPocketMax: 1500,
    monthlyAmount: 75,
    description: 'Family coverage with monthly contributions'
  }
];

// Mock insurance data - in real app, this would come from API
const mockInsuranceData: { [drugId: string]: InsuranceCoverage } = {
  'drug-1': {
    covered: true,
    coveragePercentage: 100,
    deductible: 0,
    copay: 5,
    outOfPocketMax: 1000,
    status: 'covered'
  },
  'drug-2': {
    covered: true,
    coveragePercentage: 80,
    deductible: 10,
    copay: 10,
    outOfPocketMax: 1000,
    status: 'partial'
  },
  'drug-3': {
    covered: false,
    coveragePercentage: 0,
    deductible: 0,
    copay: 0,
    outOfPocketMax: 0,
    status: 'not-covered'
  },
  // Default for other drugs
  'default': {
    covered: true,
    coveragePercentage: 70,
    deductible: 15,
    copay: 8,
    outOfPocketMax: 1000,
    status: 'partial'
  }
};

/**
 * Check insurance coverage for a specific drug
 */
export async function checkInsuranceCoverage(drugId: string): Promise<InsuranceCheckResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const coverage = mockInsuranceData[drugId] || mockInsuranceData['default'];

  return {
    drugId,
    coverage: { ...coverage }
  };
}

/**
 * Check insurance coverage for a specific drug with selected scheme
 */
export async function checkInsuranceCoverageWithScheme(drugId: string, schemeId: string): Promise<InsuranceCheckResult> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const scheme = availableSchemes.find(s => s.id === schemeId);
  if (!scheme) {
    throw new Error('Invalid insurance scheme selected');
  }

  const coverage: InsuranceCoverage = {
    covered: true,
    coveragePercentage: scheme.coveragePercentage,
    deductible: scheme.deductible,
    copay: scheme.copay,
    outOfPocketMax: scheme.outOfPocketMax,
    status: scheme.coveragePercentage >= 80 ? 'covered' : 'partial',
    scheme
  };

  return {
    drugId,
    coverage
  };
}

/**
 * Calculate the amount the user needs to pay after insurance deduction
 */
export function calculateDeductedAmount(
  originalPrice: number,
  coverage: InsuranceCoverage,
  currentOutOfPocket: number = 0
): {
  finalAmount: number;
  insurancePaid: number;
  breakdown: {
    original: number;
    deductible: number;
    copay: number;
    insuranceCoverage: number;
    remainingOutOfPocket: number;
  };
} {
  let remainingAmount = originalPrice;
  let insurancePaid = 0;
  let deductibleApplied = 0;
  let copayApplied = coverage.copay;
  let coverageApplied = 0;

  // Apply deductible first
  if (currentOutOfPocket < coverage.deductible) {
    const deductibleNeeded = coverage.deductible - currentOutOfPocket;
    deductibleApplied = Math.min(deductibleNeeded, remainingAmount);
    remainingAmount -= deductibleApplied;
  }

  // Apply copay
  if (remainingAmount > 0) {
    copayApplied = Math.min(coverage.copay, remainingAmount);
    remainingAmount -= copayApplied;
  }

  // Apply insurance coverage percentage
  if (remainingAmount > 0 && coverage.coveragePercentage > 0) {
    coverageApplied = (remainingAmount * coverage.coveragePercentage) / 100;
    insurancePaid += coverageApplied;
    remainingAmount -= coverageApplied;
  }

  const finalAmount = deductibleApplied + copayApplied + remainingAmount;

  return {
    finalAmount,
    insurancePaid,
    breakdown: {
      original: originalPrice,
      deductible: deductibleApplied,
      copay: copayApplied,
      insuranceCoverage: coverageApplied,
      remainingOutOfPocket: remainingAmount
    }
  };
}

/**
 * Get user's current insurance information
 * In real app, this would fetch from user profile/API
 */
export async function getUserInsuranceInfo(): Promise<{
  hasInsurance: boolean;
  planName?: string;
  memberId?: string;
  currentOutOfPocket: number;
  selectedScheme?: InsuranceScheme;
}> {
  // Mock user insurance info
  const userInsurance = localStorage.getItem('userInsurance');
  if (userInsurance) {
    const parsed = JSON.parse(userInsurance);
    if (parsed.selectedSchemeId) {
      parsed.selectedScheme = availableSchemes.find(s => s.id === parsed.selectedSchemeId);
    }
    return parsed;
  }

  // Default mock data
  return {
    hasInsurance: true,
    planName: 'Standard Health Plan',
    memberId: 'MEM123456',
    currentOutOfPocket: 50, // Amount already paid this year
    selectedScheme: availableSchemes[0] // Default to basic plan
  };
}

/**
 * Save user's insurance scheme selection
 */
export async function saveUserInsuranceScheme(schemeId: string, customMonthlyAmount?: number): Promise<void> {
  const scheme = availableSchemes.find(s => s.id === schemeId);
  if (!scheme) {
    throw new Error('Invalid insurance scheme selected');
  }

  const userInsurance = await getUserInsuranceInfo();
  const updatedInsurance = {
    ...userInsurance,
    selectedSchemeId: schemeId,
    selectedScheme: {
      ...scheme,
      monthlyAmount: customMonthlyAmount || scheme.monthlyAmount
    }
  };

  localStorage.setItem('userInsurance', JSON.stringify(updatedInsurance));
}
