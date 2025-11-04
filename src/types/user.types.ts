/**
 * User Profile Type Definitions for FedHealth Calculator
 */

export type MaritalStatus = 'single' | 'married' | 'couple';
export type CoverageType = 'hospital-only' | 'hospital-and-day-to-day';

/**
 * Special Healthcare Needs
 */
export type SpecialNeed = 
  | 'maternity'
  | 'children'
  | 'chronic-conditions'
  | 'mental-health'
  | 'gp-access'
  | 'comprehensive-coverage';

/**
 * Complete User Profile (all 4 steps)
 */
export interface UserProfile {
  // Step 1: Personal Information
  age: number;
  maritalStatus: MaritalStatus;
  budget: number | null;
  
  // Step 2: Family Details
  numberOfChildren: number;
  needsGapCover: boolean;
  
  // Step 3: Coverage Preferences
  coverageType: CoverageType;
  specialNeeds: SpecialNeed[];
  
  // Metadata
  currentStep: number;
  completedSteps: number[];
}

/**
 * Form Validation
 */
export interface ValidationError {
  field: string;
  message: string;
}

export interface StepValidation {
  isValid: boolean;
  errors: ValidationError[];
}

/**
 * User Profile Context Value
 */
export interface UserProfileContextValue {
  profile: UserProfile;
  
  // Update functions
  updateAge: (age: number) => void;
  updateMaritalStatus: (status: MaritalStatus) => void;
  updateBudget: (budget: number | null) => void;
  updateNumberOfChildren: (count: number) => void;
  updateNeedsGapCover: (needs: boolean) => void;
  updateCoverageType: (type: CoverageType) => void;
  toggleSpecialNeed: (need: SpecialNeed) => void;
  
  // Navigation
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  markStepComplete: (step: number) => void;
  
  // Utilities
  resetProfile: () => void;
  validateCurrentStep: () => StepValidation;
}

/**
 * Initial/Default Values Helper Type
 */
export type PartialUserProfile = Partial<UserProfile>;
