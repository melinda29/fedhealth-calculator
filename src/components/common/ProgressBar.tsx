/**
 * Progress Bar Component
 * Shows 4-step wizard progress
 */

import React from 'react';
import { Check } from 'lucide-react';
import { ProgressBarProps } from '../../types';

const ProgressBar: React.FC<ProgressBarProps> = ({ steps, currentStep, onStepClick }) => {
  const handleStepClick = (stepId: number) => {
    if (onStepClick) {
      const step = steps.find((s) => s.id === stepId);
      if (step && step.canNavigate) {
        onStepClick(stepId);
      }
    }
  };

  return (
    <div className="mb-8">
      {/* Step indicators */}
      <div className="flex justify-between items-center mb-2">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            {/* Step circle */}
            <button
              onClick={() => handleStepClick(step.id)}
              disabled={!step.canNavigate}
              className={`
                w-10 h-10 rounded-full flex items-center justify-center font-semibold 
                transition-all duration-200
                ${step.isActive ? 'bg-blue-600 text-white scale-110' : ''}
                ${step.isComplete && !step.isActive ? 'bg-blue-600 text-white' : ''}
                ${!step.isComplete && !step.isActive ? 'bg-gray-200 text-gray-400' : ''}
                ${step.canNavigate ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed'}
              `}
            >
              {step.isComplete && !step.isActive ? (
                <Check className="w-5 h-5" />
              ) : (
                step.id
              )}
            </button>

            {/* Connecting line */}
            {index < steps.length - 1 && (
              <div
                className={`
                  h-1 flex-1 mx-2 transition-all duration-200
                  ${step.isComplete ? 'bg-blue-600' : 'bg-gray-200'}
                `}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step labels */}
      <div className="flex justify-between text-sm text-gray-600 mt-2">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`flex-1 text-center ${step.isActive ? 'font-semibold text-blue-600' : ''}`}
          >
            {step.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
