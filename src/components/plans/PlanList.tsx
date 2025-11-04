/**
 * Plan List Component
 * Displays a list of plan cards
 */

import React from 'react';
import { PlanMatchResult } from '../../types';
import PlanCard from './PlanCard';

interface PlanListProps {
  plans: PlanMatchResult[];
}

const PlanList: React.FC<PlanListProps> = ({ plans }) => {
  if (plans.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">😕</div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">No plans match your criteria</h3>
        <p className="text-gray-600">
          Try adjusting your budget or requirements to see more options
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {plans.map((result, index) => (
        <PlanCard key={result.plan.id} result={result} rank={index + 1} />
      ))}
    </div>
  );
};

export default PlanList;
