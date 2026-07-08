'use client';

import { Check } from 'lucide-react';

interface ProgressIndicatorProps {
  currentStep: 1 | 2 | 3 | 4;
}

const steps = ['Upload', 'Analyse', 'Preview', 'Export'];

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-2 md:gap-3 py-6 px-4">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isActive = stepNumber === currentStep;
        const isUpcoming = stepNumber > currentStep;

        return (
          <div key={step} className="flex items-center gap-2 md:gap-3">
            {/* Step Pill */}
            <div
              className={`flex items-center justify-center gap-2 px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
                isCompleted
                  ? 'bg-[#10B981] text-white'
                  : isActive
                  ? 'bg-[#4F46E5] text-white'
                  : 'bg-[#374151] text-[#9CA3AF]'
              }`}
            >
              {isCompleted ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="w-4 h-4 text-center text-xs">{stepNumber}</span>
              )}
              <span className="hidden sm:inline">{step}</span>
            </div>

            {/* Connector Line */}
            {stepNumber < steps.length && (
              <div
                className={`hidden md:block w-12 h-1 rounded-full transition-colors duration-200 ${
                  isCompleted ? 'bg-[#10B981]' : 'bg-[#4B5563]'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
