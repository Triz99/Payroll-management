import React, { useState } from 'react';
import { Header } from './Header';
import { ProgressTracker } from './ProgressTracker';
import { PayrollOverview } from './PayrollOverview';
import { EmployeeEligibility } from './EmployeeEligibility';
import { PayComponents } from './PayComponents';
import { ComplianceRules } from './ComplianceRules';
import { ReviewSave } from './ReviewSave';
import { StickyFooter } from './StickyFooter';
import type { PayrollTypeData } from '../types';

export const PayrollTypeForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<PayrollTypeData>({
    overview: {
      name: '',
      description: '',
      frequency: 'Monthly',
      effectiveStartDate: '',
      effectiveEndDate: '',
      status: 'Active'
    },
    eligibility: {
      employeeGroups: [],
      individualOverrides: [],
      exclusionCriteria: []
    },
    payComponents: {
      basePay: {
        calculationMethod: 'Fixed',
        defaultRate: '',
        overtimeRules: false
      },
      earnings: [],
      deductions: []
    },
    compliance: {
      taxJurisdiction: '',
      regulatoryDeductions: [],
      validationRules: []
    }
  });

  const updateFormData = (section: keyof PayrollTypeData, data: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const steps = [
    { id: 1, title: 'Overview', component: PayrollOverview },
    { id: 2, title: 'Eligibility', component: EmployeeEligibility },
    { id: 3, title: 'Pay Components', component: PayComponents },
    { id: 4, title: 'Compliance', component: ComplianceRules },
    { id: 5, title: 'Review & Save', component: ReviewSave }
  ];

  const CurrentComponent = steps[currentStep - 1].component;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProgressTracker 
          steps={steps} 
          currentStep={currentStep} 
          onStepClick={setCurrentStep}
        />
        
        <div className="mt-8">
          <CurrentComponent 
            data={formData}
            updateData={updateFormData}
            onNext={() => setCurrentStep(prev => Math.min(prev + 1, 5))}
            onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 1))}
          />
        </div>
      </div>

      <StickyFooter 
        currentStep={currentStep}
        totalSteps={5}
        onNext={() => setCurrentStep(prev => Math.min(prev + 1, 5))}
        onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 1))}
        onSave={() => console.log('Save draft:', formData)}
        onSaveAndApply={() => console.log('Save and apply:', formData)}
        onCancel={() => console.log('Cancel')}
      />
    </div>
  );
};
