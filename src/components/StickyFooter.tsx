import React from 'react';
import { ChevronLeft, ChevronRight, Save, FileCheck } from 'lucide-react';

interface StickyFooterProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
  onSave: () => void;
  onSaveAndApply: () => void;
  onCancel: () => void;
}

export const StickyFooter: React.FC<StickyFooterProps> = ({
  currentStep,
  totalSteps,
  onNext,
  onPrevious,
  onSave,
  onSaveAndApply,
  onCancel
}) => {
  return (
    <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left side - Previous button */}
        <div>
          {currentStep > 1 && (
            <button
              onClick={onPrevious}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </button>
          )}
        </div>

        {/* Center - Step indicator */}
        <div className="text-sm text-gray-500">
          Step {currentStep} of {totalSteps}
        </div>

        {/* Right side - Actions */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            Cancel
          </button>
          
          <button
            onClick={onSave}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </button>

          {currentStep < totalSteps ? (
            <button
              onClick={onNext}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          ) : (
            <button
              onClick={onSaveAndApply}
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <FileCheck className="w-4 h-4 mr-2" />
              Save & Apply
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
