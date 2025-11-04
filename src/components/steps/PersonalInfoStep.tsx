/**
 * Personal Info Step (Step 1)
 * Collect age, marital status, and budget
 */

import React from 'react';
import { Heart } from 'lucide-react';
import { useUserProfile } from '../../contexts/UserProfileContext';
import { MARITAL_STATUS_OPTIONS, AGE_LIMITS } from '../../data/constants';

const PersonalInfoStep: React.FC = () => {
  const { profile, updateAge, updateMaritalStatus, updateBudget } = useUserProfile();

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Tell us about yourself</h2>

      {/* Age Input */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          How old are you?
        </label>
        <input
          type="number"
          value={profile.age}
          onChange={(e) => updateAge(parseInt(e.target.value) || 0)}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
          min={AGE_LIMITS.min}
          max={AGE_LIMITS.max}
          placeholder="Enter your age"
        />
        <p className="text-sm text-gray-500 mt-2">
          Must be between {AGE_LIMITS.min} and {AGE_LIMITS.max} years old
        </p>
      </div>

      {/* Marital Status */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          What's your relationship status?
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MARITAL_STATUS_OPTIONS.map((status) => (
            <button
              key={status.value}
              onClick={() => updateMaritalStatus(status.value as any)}
              className={`p-4 border-2 rounded-xl transition-all ${
                profile.maritalStatus === status.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <Heart
                className={`w-6 h-6 mx-auto mb-2 ${
                  profile.maritalStatus === status.value ? 'text-blue-500' : 'text-gray-400'
                }`}
              />
              <span className="font-semibold">{status.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Budget Input */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          What's your monthly budget? (Optional)
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
            R
          </span>
          <input
            type="number"
            value={profile.budget || ''}
            onChange={(e) => updateBudget(e.target.value ? parseInt(e.target.value) : null)}
            placeholder="e.g., 5000"
            className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none text-lg"
            min="0"
          />
        </div>
        <p className="text-sm text-gray-500 mt-2">
          This helps us show you plans within your budget. Leave blank to see all options.
        </p>
      </div>
    </div>
  );
};

export default PersonalInfoStep;
