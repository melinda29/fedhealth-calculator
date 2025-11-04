/**
 * Application Constants for FedHealth Calculator
 */

import { SpecialNeed } from '../types';

export const APP_CONFIG = {
  name: 'FedHealth Medical Aid Calculator',
  contactPhone: '0860 002 153',
  website: 'fedhealth.co.za',
  totalSteps: 4,
} as const;

export const AGE_LIMITS = {
  min: 18,
  max: 100,
} as const;

export const CHILDREN_OPTIONS = [0, 1, 2, 3, 4] as const;

export const MARITAL_STATUS_OPTIONS = [
  { value: 'single', label: 'Single', icon: '💙' },
  { value: 'married', label: 'Married', icon: '💍' },
  { value: 'couple', label: 'Couple', icon: '💑' },
] as const;

export const COVERAGE_TYPE_OPTIONS = [
  {
    value: 'hospital-only',
    label: 'Hospital Only',
    description: 'Cover for hospital admissions',
  },
  {
    value: 'hospital-and-day-to-day',
    label: 'Hospital + Day-to-Day',
    description: 'Comprehensive medical coverage',
  },
] as const;

export const SPECIAL_NEEDS_OPTIONS: Array<{
  value: SpecialNeed;
  label: string;
  description: string;
}> = [
  {
    value: 'maternity',
    label: 'Maternity Benefits',
    description: 'Pregnancy and birth coverage',
  },
  {
    value: 'children',
    label: 'Childhood Benefits',
    description: 'Pediatric care and immunizations',
  },
  {
    value: 'chronic-conditions',
    label: 'Chronic Conditions',
    description: '27-45 chronic conditions covered',
  },
  {
    value: 'mental-health',
    label: 'Mental Health',
    description: 'Mental wellness support',
  },
  {
    value: 'gp-access',
    label: 'GP Access',
    description: 'Unlimited GP visits',
  },
  {
    value: 'comprehensive-coverage',
    label: 'Premium Coverage',
    description: 'Top-tier comprehensive benefits',
  },
];

export const WIZARD_STEPS = [
  {
    id: 1,
    title: 'Personal',
    description: 'Tell us about yourself',
  },
  {
    id: 2,
    title: 'Family',
    description: 'Family structure and needs',
  },
  {
    id: 3,
    title: 'Coverage',
    description: 'Coverage preferences',
  },
  {
    id: 4,
    title: 'Results',
    description: 'Your recommended plans',
  },
] as const;

export const SCORING_WEIGHTS = {
  specialNeedsMatch: {
    maternity: 30,
    children: 20,
    mentalHealth: 15,
    chronicConditions: 10,
    gpAccess: 25,
    comprehensiveCoverage: 20,
  },
  ageGroupMatch: 20,
  budgetEfficiency: 10,
} as const;
