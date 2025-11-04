/**
 * Pricing Calculator Utilities
 */

import { FedHealthPlan, UserProfile, FamilyStructureKey } from '../types';

/**
 * Calculate the family structure key based on user profile
 */
export function getFamilyStructureKey(profile: UserProfile): FamilyStructureKey {
  if (profile.maritalStatus === 'single') {
    return 'single';
  }
  
  if (profile.numberOfChildren === 0) {
    return 'couple';
  }
  
  if (profile.numberOfChildren === 1) {
    return 'coupleOneChild';
  }
  
  return 'coupleTwoChildren';
}

/**
 * Get the monthly price for a plan based on family structure
 * Prefers Elect pricing if available
 */
export function getPriceForFamily(
  plan: FedHealthPlan,
  profile: UserProfile,
  useElect: boolean = true
): number {
  const familyKey = getFamilyStructureKey(profile);
  
  // Try to use Elect pricing if available and requested
  if (useElect && plan.pricing.elect) {
    const electPrice = plan.pricing.elect[familyKey];
    if (electPrice !== undefined && electPrice !== null) {
      return electPrice;
    }
  }
  
  // Fall back to standard pricing
  const standardPrice = plan.pricing[familyKey];
  return standardPrice || 0;
}

/**
 * Calculate annual cost from monthly price
 */
export function calculateAnnualCost(monthlyPrice: number): number {
  return monthlyPrice * 12;
}

/**
 * Calculate savings if using Elect option
 */
export function calculateElectSavings(plan: FedHealthPlan, profile: UserProfile): number {
  if (!plan.pricing.elect) {
    return 0;
  }
  
  const standardPrice = getPriceForFamily(plan, profile, false);
  const electPrice = getPriceForFamily(plan, profile, true);
  
  return standardPrice - electPrice;
}

/**
 * Calculate percentage saved with Elect
 */
export function calculateElectSavingsPercentage(plan: FedHealthPlan, profile: UserProfile): number {
  if (!plan.pricing.elect) {
    return 0;
  }
  
  const savings = calculateElectSavings(plan, profile);
  const standardPrice = getPriceForFamily(plan, profile, false);
  
  if (standardPrice === 0) {
    return 0;
  }
  
  return Math.round((savings / standardPrice) * 100);
}

/**
 * Format price as currency string
 */
export function formatPrice(price: number): string {
  return `R${price.toLocaleString()}`;
}

/**
 * Check if plan is within budget
 */
export function isWithinBudget(
  plan: FedHealthPlan,
  profile: UserProfile,
  useElect: boolean = true
): boolean {
  if (!profile.budget) {
    return true; // No budget constraint
  }
  
  const price = getPriceForFamily(plan, profile, useElect);
  return price <= profile.budget;
}
