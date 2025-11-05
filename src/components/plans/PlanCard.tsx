/**
 * Plan Card Component
 * Displays an individual medical aid plan
 */

import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PlanMatchResult } from '../../types';
import { formatPrice, calculateElectSavingsPercentage } from '../../utils/pricingCalculator';
import { useUserProfile } from '../../contexts/UserProfileContext';

interface PlanCardProps {
  result: PlanMatchResult;
  rank: number;
}

const PlanCard: React.FC<PlanCardProps> = ({ result, rank }) => {
  const { plan, price, matchReasons, isRecommended } = result;
  const { profile } = useUserProfile();

  const electSavingsPercent = calculateElectSavingsPercentage(plan, profile);

  return (
    <div
      className={`relative border-2 rounded-2xl overflow-hidden transition-all hover:shadow-xl ${
        isRecommended ? 'border-yellow-400 shadow-lg' : 'border-gray-200'
      }`}
    >
      {/* Best Match Badge */}
      {isRecommended && (
        <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 z-10">
          <Sparkles className="w-4 h-4" />
          Best Match
        </div>
      )}

      {/* Color Bar */}
      <div className={`h-2 bg-gradient-to-r ${plan.color}`} />

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 pt-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                #{rank}
              </span>
              <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
            </div>
            <p className="text-gray-600 text-sm font-medium">{plan.tagline}</p>
            <p className="text-gray-500 text-sm mt-1">{plan.targetAudience}</p>
          </div>

          {/* Price */}
          <div className="mt-4 md:mt-0 md:text-right">
            <div className="text-3xl font-bold text-gray-900">
              {formatPrice(price)}
              <span className="text-lg text-gray-500 font-normal">/month</span>
            </div>
            {plan.hasElectOption && electSavingsPercent > 0 && (
              <div className="text-sm text-green-600 font-semibold mt-1">
                Save {electSavingsPercent}% with Elect option
              </div>
            )}
            <div className="text-sm text-gray-500 mt-1">
              {formatPrice(price * 12)}/year
            </div>
          </div>
        </div>

        {/* Match Reasons */}
        {matchReasons.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="font-semibold text-blue-900 text-sm mb-2">Why this plan matches you:</div>
            <ul className="space-y-1">
              {matchReasons.slice(0, 3).map((reason, i) => (
                <li key={i} className="text-sm text-blue-700 flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Coverage Details */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2 text-sm">Hospital Coverage</h4>
            <p className="text-gray-600 text-sm">{plan.hospitalCoverage}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2 text-sm">Day-to-Day Benefits</h4>
            <p className="text-gray-600 text-sm">
              {plan.dayToDayIncluded ? 'Included with threshold benefits' : 'Optional add-on'}
            </p>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-3 text-sm">Key Benefits</h4>
          <div className="grid md:grid-cols-2 gap-2">
            {plan.keyBenefits.map((benefit, i) => (
              <div key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold">
            Select This Plan
          </button>
          <button className="px-6 border-2 border-gray-300 text-gray-700 py-3 rounded-xl hover:border-blue-500 hover:text-blue-600 transition-colors font-semibold">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlanCard;
