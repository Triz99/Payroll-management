export interface PayrollOverview {
  name: string;
  description: string;
  frequency: 'Weekly' | 'Bi-Weekly' | 'Semi-Monthly' | 'Monthly' | 'Custom';
  effectiveStartDate: string;
  effectiveEndDate: string;
  status: 'Active' | 'Inactive';
}

export interface EmployeeEligibility {
  employeeGroups: string[];
  individualOverrides: string[];
  exclusionCriteria: string[];
}

export interface BasePay {
  calculationMethod: 'Fixed' | 'Hourly' | 'Commission' | 'Hybrid';
  defaultRate: string;
  overtimeRules: boolean;
}

export interface Earning {
  id: string;
  type: string;
  calculation: 'Fixed' | 'Percentage' | 'Formula';
  amount: string;
  taxable: boolean;
}

export interface Deduction {
  id: string;
  type: string;
  amount: string;
  preTax: boolean;
}

export interface PayComponents {
  basePay: BasePay;
  earnings: Earning[];
  deductions: Deduction[];
}

export interface Compliance {
  taxJurisdiction: string;
  regulatoryDeductions: string[];
  validationRules: string[];
}

export interface PayrollTypeData {
  overview: PayrollOverview;
  eligibility: EmployeeEligibility;
  payComponents: PayComponents;
  compliance: Compliance;
}
