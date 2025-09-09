import React from 'react';
import { FileCheck, AlertTriangle, CheckCircle, Bookmark } from 'lucide-react';
import type { PayrollTypeData } from '../types';

interface ReviewSaveProps {
  data: PayrollTypeData;
  updateData: (section: keyof PayrollTypeData, data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const ReviewSave: React.FC<ReviewSaveProps> = ({ data }) => {
  const [saveAsTemplate, setSaveAsTemplate] = React.useState(false);

  const validationIssues = [
    ...(data.overview.name ? [] : ['Payroll type name is required']),
    ...(data.eligibility.employeeGroups.length === 0 ? ['At least one employee group must be selected'] : []),
    ...(data.payComponents.basePay.defaultRate ? [] : ['Default rate must be specified'])
  ];

  const getSectionStatus = (sectionName: string) => {
    switch (sectionName) {
      case 'overview':
        return data.overview.name ? 'complete' : 'incomplete';
      case 'eligibility':
        return data.eligibility.employeeGroups.length > 0 ? 'complete' : 'incomplete';
      case 'payComponents':
        return data.payComponents.basePay.defaultRate ? 'complete' : 'incomplete';
      case 'compliance':
        return 'complete';
      default:
        return 'incomplete';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg mr-3">
              <FileCheck className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Review & Save</h2>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Validation Alerts */}
          {validationIssues.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                <div className="ml-3">
                  <h4 className="text-sm font-medium text-red-900">Please fix the following issues:</h4>
                  <ul className="mt-2 text-sm text-red-700 list-disc list-inside">
                    {validationIssues.map((issue, index) => (
                      <li key={index}>{issue}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Summary Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Overview Summary */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900">Overview</h3>
                <div className={`w-3 h-3 rounded-full ${getSectionStatus('overview') === 'complete' ? 'bg-green-500' : 'bg-red-500'}`} />
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <div><span className="font-medium">Name:</span> {data.overview.name || 'Not specified'}</div>
                <div><span className="font-medium">Frequency:</span> {data.overview.frequency}</div>
                <div><span className="font-medium">Status:</span> {data.overview.status}</div>
                {data.overview.effectiveStartDate && (
                  <div><span className="font-medium">Start Date:</span> {data.overview.effectiveStartDate}</div>
                )}
              </div>
            </div>

            {/* Eligibility Summary */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900">Employee Eligibility</h3>
                <div className={`w-3 h-3 rounded-full ${getSectionStatus('eligibility') === 'complete' ? 'bg-green-500' : 'bg-red-500'}`} />
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <div><span className="font-medium">Groups:</span> {data.eligibility.employeeGroups.length} selected</div>
                <div><span className="font-medium">Overrides:</span> {data.eligibility.individualOverrides.length} employees</div>
                <div><span className="font-medium">Exclusions:</span> {data.eligibility.exclusionCriteria.length} criteria</div>
              </div>
            </div>

            {/* Pay Components Summary */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900">Pay Components</h3>
                <div className={`w-3 h-3 rounded-full ${getSectionStatus('payComponents') === 'complete' ? 'bg-green-500' : 'bg-red-500'}`} />
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <div><span className="font-medium">Base Pay:</span> {data.payComponents.basePay.calculationMethod}</div>
                <div><span className="font-medium">Default Rate:</span> ${data.payComponents.basePay.defaultRate || '0.00'}</div>
                <div><span className="font-medium">Earnings:</span> {data.payComponents.earnings.length} additions</div>
                <div><span className="font-medium">Deductions:</span> {data.payComponents.deductions.length} configured</div>
              </div>
            </div>

            {/* Compliance Summary */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900">Compliance</h3>
                <div className={`w-3 h-3 rounded-full ${getSectionStatus('compliance') === 'complete' ? 'bg-green-500' : 'bg-red-500'}`} />
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <div><span className="font-medium">Jurisdiction:</span> {data.compliance.taxJurisdiction || 'Auto-detect'}</div>
                <div><span className="font-medium">Regulatory:</span> {data.compliance.regulatoryDeductions.length} deductions</div>
                <div><span className="font-medium">Validation:</span> {data.compliance.validationRules.length} rules</div>
              </div>
            </div>
          </div>

          {/* Template Option */}
          <div className="border border-gray-200 rounded-lg p-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={saveAsTemplate}
                onChange={(e) => setSaveAsTemplate(e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <Bookmark className="w-4 h-4 ml-2 mr-2 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                Save this Payroll Type as a Template
              </span>
            </label>
            <p className="mt-1 ml-6 text-xs text-gray-500">
              Templates can be reused to quickly create similar payroll types in the future.
            </p>
          </div>

          {/* Success Message */}
          {validationIssues.length === 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="ml-3">
                  <h4 className="text-sm font-medium text-green-900">Ready to Save</h4>
                  <p className="mt-1 text-sm text-green-700">
                    All required fields are completed and the configuration is valid. You can now save this payroll type.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
