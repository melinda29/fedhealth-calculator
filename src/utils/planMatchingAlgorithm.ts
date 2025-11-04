/**
 * Plan Matching Algorithm
 * Filters and scores plans based on user profile
 */

import { FedHealthPlan, UserProfile, PlanMatchResult } from '../types';
import { getPriceForFamily, getFamilyStructureKey } from './pricingCalculator';
import { SCORING_WEIGHTS } from '../data/constants';

/**
 * Filter plans based on hard requirements
 */
export function filterPlans(plans: FedHealthPlan[], profile: UserProfile): FedHealthPlan[] {
  return plans.filter((plan) => {
    // Age restriction check
    if (plan.ageRestriction?.max && profile.age > plan.ageRestriction.max) {
      return false;
    }
    
    if (plan.ageRestriction?.min && profile.age < plan.ageRestriction.min) {
      return false;
    }
    
    // Marital status check
    if (!plan.suitableFor.maritalStatus.includes(profile.maritalStatus)) {
      return false;
    }
    
    // Children check
    if (profile.numberOfChildren > plan.suitableFor.maxChildren) {
      return false;
    }
    
    // Budget check (if budget is set)
    if (profile.budget) {
      const familyKey = getFamilyStructureKey(profile);
      
      // Try elect price first if available
      const planPrice = plan.pricing.elect?.[familyKey] ?? plan.pricing[familyKey];
      
      if (planPrice && planPrice > profile.budget) {
        return false;
      }
    }
    
    return true;
  });
}

/**
 * Calculate match score for a plan
 */
export function scorePlan(plan: FedHealthPlan, profile: UserProfile): number {
  let score = 0;
  
  // Special needs matching
  if (profile.specialNeeds.includes('maternity') && plan.maternityBenefits) {
    score += SCORING_WEIGHTS.specialNeedsMatch.maternity;
  }
  
  if (profile.specialNeeds.includes('children') && plan.maternityBenefits) {
    score += SCORING_WEIGHTS.specialNeedsMatch.children;
  }
  
  if (profile.specialNeeds.includes('mental-health') && plan.mentalHealthBenefit) {
    score += SCORING_WEIGHTS.specialNeedsMatch.mentalHealth;
  }
  
  if (profile.specialNeeds.includes('chronic-conditions')) {
    score += SCORING_WEIGHTS.specialNeedsMatch.chronicConditions;
  }
  
  if (profile.specialNeeds.includes('gp-access') && plan.premiumGPAccess) {
    score += SCORING_WEIGHTS.specialNeedsMatch.gpAccess;
  }
  
  if (profile.specialNeeds.includes('comprehensive-coverage')) {
    score += SCORING_WEIGHTS.specialNeedsMatch.comprehensiveCoverage;
  }
  
  // Age group matching
  const [minAge, maxAge] = plan.suitableFor.ageGroup
    .split('-')
    .map((a) => parseInt(a.replace('+', '')));
  
  if (profile.age >= minAge && profile.age <= maxAge) {
    score += SCORING_WEIGHTS.ageGroupMatch;
  }
  
  // Budget efficiency (if budget is set)
  if (profile.budget) {
    const planPrice = getPriceForFamily(plan, profile, true);
    if (planPrice > 0) {
      const budgetEfficiency = (profile.budget - planPrice) / profile.budget;
      score += budgetEfficiency * SCORING_WEIGHTS.budgetEfficiency;
    }
  }
  
  return score;
}

/**
 * Generate match reasons for a plan
 */
export function generateMatchReasons(plan: FedHealthPlan, profile: UserProfile): string[] {
  const reasons: string[] = [];
  
  // Age match
  const [minAge, maxAge] = plan.suitableFor.ageGroup
    .split('-')
    .map((a) => parseInt(a.replace('+', '')));
  
  if (profile.age >= minAge && profile.age <= maxAge) {
    reasons.push(`Perfect age fit (${plan.suitableFor.ageGroup})`);
  }
  
  // Family structure
  if (profile.maritalStatus === 'single' && plan.suitableFor.maritalStatus.includes('single')) {
    reasons.push('Designed for singles');
  } else if (profile.maritalStatus !== 'single') {
    if (profile.numberOfChildren === 0) {
      reasons.push('Great for couples');
    } else {
      reasons.push(`Covers families with ${profile.numberOfChildren} child${profile.numberOfChildren > 1 ? 'ren' : ''}`);
    }
  }
  
  // Special needs
  if (profile.specialNeeds.includes('maternity') && plan.maternityBenefits) {
    reasons.push('Comprehensive maternity benefits');
  }
  
  if (profile.specialNeeds.includes('mental-health') && plan.mentalHealthBenefit) {
    reasons.push('Mental health support included');
  }
  
  if (profile.specialNeeds.includes('gp-access') && plan.premiumGPAccess) {
    reasons.push('Unlimited GP access');
  }
  
  // Budget
  if (profile.budget) {
    const planPrice = getPriceForFamily(plan, profile, true);
    const budgetPercentage = Math.round((planPrice / profile.budget) * 100);
    
    if (budgetPercentage <= 80) {
      reasons.push(`Well within budget (${budgetPercentage}% of budget)`);
    } else if (budgetPercentage <= 100) {
      reasons.push('Fits your budget');
    }
  }
  
  // Elect option
  if (plan.hasElectOption) {
    reasons.push('Save 25% with Elect option');
  }
  
  return reasons;
}

/**
 * Generate pros for a plan
 */
export function generatePros(plan: FedHealthPlan): string[] {
  const pros: string[] = [];
  
  if (plan.hospitalCoverage.includes('Unlimited')) {
    pros.push('Unlimited hospital cover');
  }
  
  if (plan.dayToDayIncluded) {
    pros.push('Day-to-day benefits included');
  }
  
  if (plan.maternityBenefits) {
    pros.push('Maternity benefits');
  }
  
  if (plan.mentalHealthBenefit) {
    pros.push('Mental health support');
  }
  
  if (plan.premiumGPAccess) {
    pros.push('Unlimited GP visits');
  }
  
  if (plan.ohebBenefit) {
    pros.push('Out-of-hospital expenses benefit');
  }
  
  if (plan.hasElectOption) {
    pros.push('Elect option available');
  }
  
  return pros;
}

/**
 * Generate cons for a plan
 */
export function generateCons(plan: FedHealthPlan, profile: UserProfile): string[] {
  const cons: string[] = [];
  
  // Age restrictions
  if (plan.ageRestriction?.max && profile.age > plan.ageRestriction.max - 5) {
    cons.push(`Age limit: ${plan.ageRestriction.max} years`);
  }
  
  // Network restrictions
  if (plan.hospitalCoverage.includes('Network') && !plan.hospitalCoverage.includes('any')) {
    cons.push('Network hospital restrictions apply');
  }
  
  // Price relative to budget
  if (profile.budget) {
    const planPrice = getPriceForFamily(plan, profile, true);
    const budgetPercentage = Math.round((planPrice / profile.budget) * 100);
    
    if (budgetPercentage > 90 && budgetPercentage <= 100) {
      cons.push('Uses most of your budget');
    }
  }
  
  return cons;
}

/**
 * Get recommended plans sorted by match score
 */
export function getRecommendedPlans(
  allPlans: FedHealthPlan[],
  profile: UserProfile
): PlanMatchResult[] {
  // Filter plans
  const eligiblePlans = filterPlans(allPlans, profile);
  
  // Score and enrich plans
  const scoredPlans = eligiblePlans.map((plan) => {
    const matchScore = scorePlan(plan, profile);
    const price = getPriceForFamily(plan, profile, true);
    const matchReasons = generateMatchReasons(plan, profile);
    const pros = generatePros(plan);
    const cons = generateCons(plan, profile);
    
    return {
      plan,
      matchScore,
      price,
      matchReasons,
      pros,
      cons,
      isRecommended: false, // Will be set below
    };
  });
  
  // Sort by match score (highest first)
  const sortedPlans = scoredPlans.sort((a, b) => b.matchScore - a.matchScore);
  
  // Mark the top plan as recommended
  if (sortedPlans.length > 0) {
    sortedPlans[0].isRecommended = true;
  }
  
  return sortedPlans;
}

export default getRecommendedPlans;
