/**
 * Results Step (Step 4)
 * Display recommended plans based on user profile
 */

import React, { useMemo } from 'react';
import { Shield } from 'lucide-react';
import { useUserProfile } from '../../contexts/UserProfileContext';
import PlanList from '../plans/PlanList';
import fedhealthPlans from '../../data/plansData';
import { getRecommendedPlans } from '../../utils/planMatchingAlgorithm';
import { APP_CONFIG } from '../../data/constants';

const ResultsStep: React.FC = () => {
  const { profile } = useUserProfile();

  // Calculate recommended plans using useMemo for performance
  const recommendedPlans = useMemo(() => {
    return getRecommendedPlans(fedhealthPlans, profile);
  }, [profile]);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Recommended Plans</h2>
        <p className="text-gray-600">
          Based on your profile, here are the best FedHealth plans for you
        </p>
        {recommendedPlans.length > 0 && (
          <p className="text-sm text-gray-500 mt-2">
            Showing {recommendedPlans.length} plan{recommendedPlans.length !== 1 ? 's' : ''} that match your needs
          </p>
        )}
      </div>

      {/* Plan Results */}
      <PlanList plans={recommendedPlans} />

      {/* Gap Cover Notice */}
      {profile.needsGapCover && recommendedPlans.length > 0 && (
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6 mt-8">
          <h3 className="font-bold text-yellow-900 mb-2 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Gap Cover Available
          </h3>
          <p className="text-yellow-800 text-sm">
            Gap cover can be added to any of these plans. Contact your broker at{' '}
            <a
              href={`tel:${APP_CONFIG.contactPhone}`}
              className="font-semibold hover:underline"
            >
              {APP_CONFIG.contactPhone}
            </a>{' '}
            for gap cover options and pricing.
          </p>
        </div>
      )}

      {/* Contact Information */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 text-center">
        <h3 className="font-bold text-blue-900 mb-2">Need Help Choosing?</h3>
        <p className="text-blue-800 text-sm mb-4">
          Our team is here to help you find the perfect plan for your needs
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`tel:${APP_CONFIG.contactPhone}`}
            className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-semibold"
          >
            Call {APP_CONFIG.contactPhone}
          </a>
          <a
            href={`https://${APP_CONFIG.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition-colors font-semibold"
          >
            Visit {APP_CONFIG.website}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ResultsStep;
