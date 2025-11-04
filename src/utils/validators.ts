/**
 * Form Validation Utilities
 */

import { UserProfile, StepValidation, ValidationError } from '../types';
import { AGE_LIMITS } from '../data/constants';

/**
 * Validate age input
 */
export function validateAge(age: number): ValidationError | null {
  if (!age || isNaN(age)) {
    return {
      field: 'age',
      message: 'Please enter your age',
    };
  }
  
  if (age < AGE_LIMITS.min) {
    return {
      field: 'age',
      message: `Age must be at least ${AGE_LIMITS.min}`,
    };
  }
  
  if (age > AGE_LIMITS.max) {
    return {
      field: 'age',
      message: `Age must be ${AGE_LIMITS.max} or less`,
    };
  }
  
  return null;
}

/**
 * Validate budget input
 */
export function validateBudget(budget: number | null): ValidationError | null {
  // Budget is optional
  if (budget === null || budget === undefined) {
    return null;
  }
  
  if (budget < 0) {
    return {
      field: 'budget',
      message: 'Budget must be a positive number',
    };
  }
  
  if (budget < 1000) {
    return {
      field: 'budget',
      message: 'Budget seems too low. FedHealth plans start from R1,055',
    };
  }
  
  return null;
}

/**
 * Validate Step 1: Personal Info
 */
export function validatePersonalInfoStep(profile: UserProfile): StepValidation {
  const errors: ValidationError[] = [];
  
  const ageError = validateAge(profile.age);
  if (ageError) {
    errors.push(ageError);
  }
  
  if (!profile.maritalStatus) {
    errors.push({
      field: 'maritalStatus',
      message: 'Please select your marital status',
    });
  }
  
  const budgetError = validateBudget(profile.budget);
  if (budgetError) {
    errors.push(budgetError);
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate Step 2: Family Details
 */
export function validateFamilyDetailsStep(profile: UserProfile): StepValidation {
  const errors: ValidationError[] = [];
  
  if (profile.numberOfChildren === undefined || profile.numberOfChildren < 0) {
    errors.push({
      field: 'numberOfChildren',
      message: 'Please select number of children',
    });
  }
  
  if (profile.numberOfChildren > 4) {
    errors.push({
      field: 'numberOfChildren',
      message: 'For families with more than 4 children, please contact FedHealth directly',
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate Step 3: Coverage Preferences
 */
export function validateCoverageStep(profile: UserProfile): StepValidation {
  const errors: ValidationError[] = [];
  
  if (!profile.coverageType) {
    errors.push({
      field: 'coverageType',
      message: 'Please select your coverage type',
    });
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate entire profile based on current step
 */
export function validateStep(stepNumber: number, profile: UserProfile): StepValidation {
  switch (stepNumber) {
    case 1:
      return validatePersonalInfoStep(profile);
    case 2:
      return validateFamilyDetailsStep(profile);
    case 3:
      return validateCoverageStep(profile);
    case 4:
      // Results step doesn't need validation
      return { isValid: true, errors: [] };
    default:
      return { isValid: false, errors: [{ field: 'step', message: 'Invalid step' }] };
  }
}

/**
 * Check if user can proceed to next step
 */
export function canProceedToNextStep(currentStep: number, profile: UserProfile): boolean {
  const validation = validateStep(currentStep, profile);
  return validation.isValid;
}
