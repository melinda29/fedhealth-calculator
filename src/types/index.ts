/**
 * Central Type Exports
 * 
 * Import types like this:
 * import { FedHealthPlan, UserProfile, ButtonProps } from '@/types';
 */

// Plan Types
export type {
  FedHealthPlan,
  MedicalAidPlan, // Alias for backwards compatibility
  AgeRestriction,
  PlanPricing,
  ElectPricing,
  FedHealthPricing,
  PlanSuitability,
  PlanComparison,
  PlanMatchResult,
  FamilyStructureKey,
} from './plan.types';

export {
  PlanFamily,
  PlanTier,
} from './plan.types';

// User Types
export type {
  UserProfile,
  MaritalStatus,
  CoverageType,
  SpecialNeed,
  UserProfileContextValue,
  ValidationError,
  StepValidation,
  PartialUserProfile,
} from './user.types';

// Common Types
export type {
  MatchingCriteria,
  MatchingScoreBreakdown,
  PlanRecommendation,
  WizardStep,
  ButtonProps,
  CardProps,
  ProgressBarProps,
  SelectOption,
  RadioOption,
  CheckboxOption,
  FilterOptions,
  PlanComparisonItem,
  ComparisonState,
  UserAction,
  CalculatorSession,
  AppError,
  LoadingState,
  Notification,
  StoredProfile,
  ExportData,
  FeatureFlags,
} from './common.types';

export {
  NavigationDirection,
  SortOption,
  ErrorCode,
} from './common.types';
