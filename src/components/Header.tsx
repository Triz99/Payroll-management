import React from 'react';
import { ChevronRight, Home, FileText, HelpCircle } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Title and Breadcrumb */}
          <div className="flex-1">
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-1">
              <Home className="w-4 h-4" />
              <ChevronRight className="w-4 h-4" />
              <span>Payroll</span>
              <ChevronRight className="w-4 h-4" />
              <span>Payroll Types</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">Add</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Add Payroll Type</h1>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center space-x-4">
            <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <FileText className="w-4 h-4 mr-2" />
              Save Draft
            </button>
            <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Cancel
            </button>
            <button className="inline-flex items-center p-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
