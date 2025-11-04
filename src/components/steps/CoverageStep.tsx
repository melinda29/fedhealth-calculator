/**
 * Coverage Step (Step 3)
 * Collect coverage type and special healthcare needs
 */

import React from 'react';
import { Baby, Users, Activity, Heart, Shield, Sparkles } from 'lucide-react';
import { useUserProfile } from '../../contexts/UserProfileContext';
import { COVERAGE_TYPE_OPTIONS, SPECIAL_NEEDS_OPTIONS } from '../../data/constants';

const NEED_ICONS = {
  maternity: Baby,
  children: Users,
  'chronic-conditions': Activity,
  'mental-health': Heart,
  'gp-access': Shield,
  'comprehensive-coverage': Sparkles,
};

const CoverageStep: React.FC = () => {
  const { profile, updateCoverageType, toggleSpecialNeed } = useUserProfile();

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Coverage preferences</h2>

      {/* Coverage Type */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          What type of coverage do you need?
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COVERAGE_TYPE_OPTIONS.map((option) => (
            <button
              key={option.value}
              onClick={() => updateCoverageType(option.value as any)}
              className={`p-6 border-2 rounded-xl text-left transition-all ${
                profile.coverageType === option.value
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="font-semibold text-lg mb-1">{option.label}</div>
              <div className="text-sm text-gray-600">{option.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Special Needs */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Any special healthcare needs? (Select all that apply)
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SPECIAL_NEEDS_OPTIONS.map((need) => {
            const Icon = NEED_ICONS[need.value];
            const isSelected = profile.specialNeeds.includes(need.value);

            return (
              <button
                key={need.value}
                onClick={() => toggleSpecialNeed(need.value)}
                className={`p-4 border-2 rounded-xl transition-all flex items-start gap-3 text-left ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <Icon
                  className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                    isSelected ? 'text-blue-500' : 'text-gray-400'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium">{need.label}</div>
                  <div className="text-xs text-gray-600 mt-0.5">{need.description}</div>
                </div>
                {isSelected && (
                  <div className="flex-shrink-0 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-gray-500 mt-3">
          We'll prioritize plans that match your selected needs
        </p>
      </div>
    </div>
  );
};

export default CoverageStep;
