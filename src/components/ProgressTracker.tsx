import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  id: number;
  title: string;
  component: React.ComponentType<any>;
}

interface ProgressTrackerProps {
  steps: Step[];
  currentStep: number;
  onStepClick: (step: number) => void;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  steps,
  currentStep,
  onStepClick
}) => {
  return (
    <nav aria-label="Progress" className="mb-8">
      <ol className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li key={step.id} className={`${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''} relative`}>
            {stepIdx !== steps.length - 1 && (
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className={`h-0.5 w-full ${step.id < currentStep ? 'bg-blue-600' : 'bg-gray-200'}`} />
              </div>
            )}
            <button
              onClick={() => onStepClick(step.id)}
              className={`relative w-8 h-8 flex items-center justify-center rounded-full border-2 ${
                step.id < currentStep
                  ? 'bg-blue-600 border-blue-600 hover:bg-blue-700'
                  : step.id === currentStep
                  ? 'border-blue-600 bg-white'
                  : 'border-gray-300 bg-white hover:border-gray-400'
              } transition-colors duration-200`}
            >
              <span className="sr-only">{step.title}</span>
              {step.id < currentStep ? (
                <Check className="w-5 h-5 text-white" />
              ) : (
                <span className={`text-sm font-semibold ${
                  step.id === currentStep ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {step.id}
                </span>
              )}
            </button>
            <span className={`absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium ${
              step.id <= currentStep ? 'text-blue-600' : 'text-gray-500'
            }`}>
              {step.title}
            </span>
          </li>
        ))}
      </ol>
    </nav>
  );
};
