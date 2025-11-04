/**
 * Family Details Step (Step 2)
 * Collect number of children and gap cover preference
 */

import React from 'react';
import { Users, Shield } from 'lucide-react';
import { useUserProfile } from '../../contexts/UserProfileContext';
import { CHILDREN_OPTIONS } from '../../data/constants';

const FamilyDetailsStep: React.FC = () => {
  const { profile, updateNumberOfChildren, updateNeedsGapCover } = useUserProfile();

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Family details</h2>

      {/* Number of Children */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          How many children do you have?
        </label>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CHILDREN_OPTIONS.map((num) => (
            <button
              key={num}
              onClick={() => updateNumberOfChildren(num)}
              className={`p-6 border-2 rounded-xl transition-all ${
                profile.numberOfChildren === num
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <Users
                className={`w-6 h-6 mx-auto mb-2 ${
                  profile.numberOfChildren === num ? 'text-blue-500' : 'text-gray-400'
                }`}
              />
              <span className="font-bold text-2xl block">{num}</span>
              <span className="text-xs text-gray-600 mt-1">
                {num === 0 ? 'None' : num === 1 ? 'Child' : 'Children'}
              </span>
            </button>
          ))}
        </div>
        {profile.numberOfChildren > 2 && (
          <p className="text-sm text-amber-600 mt-3 flex items-center gap-2">
            <span>⚠️</span>
            <span>Some plans may have limited family coverage. We'll show you the best options.</span>
          </p>
        )}
      </div>

      {/* Gap Cover */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Do you need gap cover?
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[true, false].map((option) => (
            <button
              key={option.toString()}
              onClick={() => updateNeedsGapCover(option)}
              className={`p-6 border-2 rounded-xl transition-all text-left ${
                profile.needsGapCover === option
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <Shield
                className={`w-6 h-6 mb-3 ${
                  profile.needsGapCover === option ? 'text-blue-500' : 'text-gray-400'
                }`}
              />
              <div className="font-semibold text-lg mb-1">
                {option ? 'Yes, I need gap cover' : 'No gap cover needed'}
              </div>
              <div className="text-sm text-gray-600">
                {option
                  ? 'Helps cover shortfalls between bills and scheme payments'
                  : 'Medical aid cover only'}
              </div>
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-3">
          Gap cover can be added to any plan. We'll provide information at the end.
        </p>
      </div>
    </div>
  );
};

export default FamilyDetailsStep;
