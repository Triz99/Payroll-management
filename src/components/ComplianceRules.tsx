import React from 'react';
import { Scale, AlertCircle, CheckCircle } from 'lucide-react';
import type { PayrollTypeData } from '../types';

interface ComplianceRulesProps {
  data: PayrollTypeData;
  updateData: (section: keyof PayrollTypeData, data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const ComplianceRules: React.FC<ComplianceRulesProps> = ({ data, updateData }) => {
  const taxJurisdictions = [
    'Federal (US)',
    'California',
    'New York',
    'Texas',
    'Florida',
    'Illinois'
  ];

  const regulatoryDeductions = [
    { id: 'federal_tax', name: 'Federal Income Tax', required: true, enabled: true },
    { id: 'social_security', name: 'Social Security', required: true, enabled: true },
    { id: 'medicare', name: 'Medicare', required: true, enabled: true },
    { id: 'state_tax', name: 'State Income Tax', required: false, enabled: false },
    { id: 'unemployment', name: 'Unemployment Insurance', required: false, enabled: false },
    { id: 'disability', name: 'Disability Insurance', required: false, enabled: false }
  ];

  const validationRules = [
    'Minimum wage compliance check',
    'Overtime rate validation (1.5x base rate)',
    'Maximum hours per pay period validation',
    'Tax withholding accuracy check',
    'Deduction limit validation'
  ];

  const handleJurisdictionChange = (jurisdiction: string) => {
    updateData('compliance', { taxJurisdiction: jurisdiction });
  };

  const toggleRegulatoryDeduction = (id: string) => {
    const current = data.compliance.regulatoryDeductions;
    const updated = current.includes(id)
      ? current.filter(d => d !== id)
      : [...current, id];
    updateData('compliance', { regulatoryDeductions: updated });
  };

  const toggleValidationRule = (rule: string) => {
    const current = data.compliance.validationRules;
    const updated = current.includes(rule)
      ? current.filter(r => r !== rule)
      : [...current, rule];
    updateData('compliance', { validationRules: updated });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-lg mr-3">
            <Scale className="w-5 h-5 text-purple-600" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">Compliance & Rules</h2>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Tax Jurisdiction */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Tax Jurisdiction
          </label>
          <select
            value={data.compliance.taxJurisdiction}
            onChange={(e) => handleJurisdictionChange(e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Auto-detect jurisdiction</option>
            {taxJurisdictions.map((jurisdiction) => (
              <option key={jurisdiction} value={jurisdiction}>
                {jurisdiction}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">
            The system will auto-detect the appropriate tax jurisdiction based on employee location and company settings.
          </p>
        </div>

        {/* Regulatory Deductions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Regulatory Deductions
          </label>
          <div className="space-y-3">
            {regulatoryDeductions.map((deduction) => (
              <div key={deduction.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={deduction.required || data.compliance.regulatoryDeductions.includes(deduction.id)}
                    onChange={() => !deduction.required && toggleRegulatoryDeduction(deduction.id)}
                    disabled={deduction.required}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">
                    {deduction.name}
                  </span>
                  {deduction.required && (
                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                      Required
                    </span>
                  )}
                </div>
                {(deduction.required || data.compliance.regulatoryDeductions.includes(deduction.id)) && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Validation Rules */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Validation Rules
          </label>
          <div className="space-y-3">
            {validationRules.map((rule) => (
              <div key={rule} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={data.compliance.validationRules.includes(rule)}
                    onChange={() => toggleValidationRule(rule)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-sm text-gray-700">{rule}</span>
                </div>
                {data.compliance.validationRules.includes(rule) && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Alert */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="ml-3">
              <h4 className="text-sm font-medium text-blue-900">Compliance Notice</h4>
              <p className="mt-1 text-sm text-blue-700">
                This payroll type configuration will be automatically validated against current labor laws and tax regulations. 
                Any non-compliance issues will be flagged before activation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
