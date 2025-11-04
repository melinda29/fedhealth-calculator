/**
 * FedHealth Medical Aid Plan Type Definitions
 */

export enum PlanFamily {
  FLEXIFED = 'flexiFED',
  MAXIMA = 'maxima',
}

export enum PlanTier {
  SAVVY = 'Savvy',
  BASIC = '1',
  STANDARD = '2',
  COMPREHENSIVE = '3',
  PREMIUM = '4',
  EXECUTIVE = 'EXEC',
  PLUS = 'PLUS',
}

/**
 * Age Restriction for Plans
 */
export interface AgeRestriction {
  min?: number;
  max?: number;
}

/**
 * FedHealth Pricing Structure
 * Prices are family-based, not per-person
 */
export interface PlanPricing {
  single: number;
  couple: number | null;
  coupleOneChild: number | null;
  coupleTwoChildren: number | null;
}

/**
 * Elect Option Pricing (Save ~25%)
 */
export interface ElectPricing {
  single: number;
  couple: number;
  coupleOneChild: number;
  coupleTwoChildren: number;
}

/**
 * Complete FedHealth Pricing with Optional Elect
 */
export interface FedHealthPricing {
  standard: PlanPricing;
  elect?: ElectPricing;
}

/**
 * Suitability Criteria
 */
export interface PlanSuitability {
  maritalStatus: ('single' | 'married' | 'couple')[];
  maxChildren: number;
  ageGroup: string; // e.g., "18-35", "40-65"
  needsLevel: 'basic' | 'moderate' | 'comprehensive' | 'premium';
  specialNeeds?: string[];
}

/**
 * Complete FedHealth Medical Aid Plan
 */
export interface FedHealthPlan {
  id: string;
  name: string;
  tagline: string;
  targetAudience: string;
  planFamily: PlanFamily;
  tier: PlanTier;
  
  // Restrictions
  ageRestriction?: AgeRestriction;
  
  // Pricing
  pricing: {
    single: number;
    couple: number | null;
    coupleOneChild: number | null;
    coupleTwoChildren: number | null;
    elect?: {
      single: number;
      couple: number;
      coupleOneChild: number;
      coupleTwoChildren: number;
    };
  };
  
  // Visual
  color: string; // Tailwind gradient classes
  
  // Benefits
  keyBenefits: string[];
  hospitalCoverage: string;
  dayToDayIncluded: boolean;
  
  // Suitability
  suitableFor: PlanSuitability;
  
  // Feature Flags
  hasElectOption: boolean;
  maternityBenefits?: boolean;
  mentalHealthBenefit?: boolean;
  premiumGPAccess?: boolean;
  ohebBenefit?: boolean; // Out-of-Hospital Expenses Benefit
}

/**
 * Legacy alias for backwards compatibility
 */
export type MedicalAidPlan = FedHealthPlan;

/**
 * Plan Match Result with Scoring
 */
export interface PlanMatchResult {
  plan: FedHealthPlan;
  matchScore: number; // 0-100
  price: number; // Calculated price for user's family structure
  matchReasons: string[];
  pros: string[];
  cons?: string[];
  isRecommended: boolean;
}

/**
 * Family Structure Key for Pricing
 */
export type FamilyStructureKey = 'single' | 'couple' | 'coupleOneChild' | 'coupleTwoChildren';

/**
 * Plan Comparison Data
 */
export interface PlanComparison {
  planId: string;
  planName: string;
  monthlyPrice: number;
  annualPrice: number;
  hasElectOption: boolean;
  electSavings?: number;
}
