import React from 'react';
import { Briefcase, Info } from 'lucide-react';
import type { PayrollTypeData } from '../types';

interface PayrollOverviewProps {
  data: PayrollTypeData;
  updateData: (section: keyof PayrollTypeData, data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const PayrollOverview: React.FC<PayrollOverviewProps> = ({ data, updateData, onNext }) => {
  const handleUpdate = (field: string, value: any) => {
    updateData('overview', { [field]: value });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center">
          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg mr-3">
            <Briefcase className="w-5 h-5 text-blue-600" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">Payroll Type Overview</h2>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Payroll Type Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Payroll Type Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              value={data.overview.name}
              onChange={(e) => handleUpdate('name', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Executive Monthly Payroll"
            />
          </div>

          {/* Payroll Frequency */}
          <div>
            <label htmlFor="frequency" className="block text-sm font-medium text-gray-700 mb-2">
              Payroll Frequency
              <button className="ml-1 text-gray-400 hover:text-gray-600">
                <Info className="w-4 h-4" />
              </button>
            </label>
            <select
              id="frequency"
              value={data.overview.frequency}
              onChange={(e) => handleUpdate('frequency', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="Weekly">Weekly</option>
              <option value="Bi-Weekly">Bi-Weekly</option>
              <option value="Semi-Monthly">Semi-Monthly</option>
              <option value="Monthly">Monthly</option>
              <option value="Custom">Custom</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            id="description"
            rows={3}
            value={data.overview.description}
            onChange={(e) => handleUpdate('description', e.target.value)}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Describe the purpose and scope of this payroll type..."
          />
        </div>

        {/* Effective Date Range */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
              Effective Start Date
            </label>
            <input
              type="date"
              id="startDate"
              value={data.overview.effectiveStartDate}
              onChange={(e) => handleUpdate('effectiveStartDate', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
              Effective End Date
            </label>
            <input
              type="date"
              id="endDate"
              value={data.overview.effectiveEndDate}
              onChange={(e) => handleUpdate('effectiveEndDate', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Status Toggle */}
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={data.overview.status === 'Active'}
              onChange={(e) => handleUpdate('status', e.target.checked ? 'Active' : 'Inactive')}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm font-medium text-gray-700">
              Set as Active
            </span>
          </label>
          <p className="mt-1 text-xs text-gray-500">
            Active payroll types can be assigned to employees and used for payroll processing.
          </p>
        </div>
      </div>
    </div>
  );
};
