import React, { useState } from 'react';
import { Users, Search, Plus, X } from 'lucide-react';
import type { PayrollTypeData } from '../types';

interface EmployeeEligibilityProps {
  data: PayrollTypeData;
  updateData: (section: keyof PayrollTypeData, data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const EmployeeEligibility: React.FC<EmployeeEligibilityProps> = ({ data, updateData }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const employeeGroups = [
    'Full-time Employees',
    'Part-time Employees',
    'Management',
    'Sales Team',
    'Engineering',
    'HR Department',
    'Finance Team'
  ];

  const exclusionOptions = [
    'Contractors',
    'Interns',
    'Part-time Workers',
    'Temporary Staff',
    'Probationary Employees'
  ];

  const handleGroupToggle = (group: string) => {
    const currentGroups = data.eligibility.employeeGroups;
    const updatedGroups = currentGroups.includes(group)
      ? currentGroups.filter(g => g !== group)
      : [...currentGroups, group];
    
    updateData('eligibility', { employeeGroups: updatedGroups });
  };

  const handleExclusionToggle = (criterion: string) => {
    const currentCriteria = data.eligibility.exclusionCriteria;
    const updatedCriteria = currentCriteria.includes(criterion)
      ? currentCriteria.filter(c => c !== criterion)
      : [...currentCriteria, criterion];
    
    updateData('eligibility', { exclusionCriteria: updatedCriteria });
  };

  return (
    <div className="space-y-6">
      {/* Employee Groups */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg mr-3">
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Employee Eligibility & Scope</h2>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Applicable Employee Groups */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Applicable Employee Groups
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {employeeGroups.map((group) => (
                <label key={group} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={data.eligibility.employeeGroups.includes(group)}
                    onChange={() => handleGroupToggle(group)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">{group}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Individual Overrides */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Individual Employee Overrides
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-12 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Search and select employees..."
              />
              <button className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <Plus className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              </button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.eligibility.individualOverrides.map((employee, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                >
                  {employee}
                  <button
                    type="button"
                    className="ml-1 text-blue-600 hover:text-blue-800"
                    onClick={() => {
                      const updated = data.eligibility.individualOverrides.filter((_, i) => i !== index);
                      updateData('eligibility', { individualOverrides: updated });
                    }}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Exclusion Criteria */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Exclusion Criteria
            </label>
            <div className="space-y-2">
              {exclusionOptions.map((criterion) => (
                <label key={criterion} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={data.eligibility.exclusionCriteria.includes(criterion)}
                    onChange={() => handleExclusionToggle(criterion)}
                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-sm text-gray-700">{criterion}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
