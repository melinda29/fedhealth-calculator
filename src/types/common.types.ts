/**
 * Common Utility Types
 */

/**
 * Matching Algorithm Types
 */
export interface MatchingCriteria {
  affordabilityWeight: number; // 0-1
  coverageWeight: number; // 0-1
  networkWeight: number; // 0-1
  featuresWeight: number; // 0-1
}

export interface MatchingScoreBreakdown {
  affordabilityScore: number;
  coverageScore: number;
  networkScore: number;
  featuresScore: number;
  totalScore: number;
}

export interface PlanRecommendation {
  planId: string;
  matchScore: number;
  scoreBreakdown: MatchingScoreBreakdown;
  ranking: number; // 1, 2, 3, etc.
  reasons: string[];
  warnings?: string[];
}

/**
 * Wizard/Stepper Types
 */
export interface WizardStep {
  id: number;
  title: string;
  description: string;
  isComplete: boolean;
  isActive: boolean;
  canNavigate: boolean;
}

export enum NavigationDirection {
  NEXT = 'next',
  PREVIOUS = 'previous',
  JUMP = 'jump',
}

/**
 * UI Component Types
 */
export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  className?: string;
  elevated?: boolean;
  hoverable?: boolean;
  onClick?: () => void;
}

export interface ProgressBarProps {
  steps: WizardStep[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
}

/**
 * Form Input Types
 */
export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface CheckboxOption {
  value: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/**
 * Filtering and Sorting Types
 */
export enum SortOption {
  MATCH_SCORE = 'matchScore',
  PRICE_LOW_HIGH = 'priceLowHigh',
  PRICE_HIGH_LOW = 'priceHighLow',
  COVERAGE_HIGH_LOW = 'coverageHighLow',
  ALPHABETICAL = 'alphabetical',
}

export interface FilterOptions {
  providers?: string[];
  minPrice?: number;
  maxPrice?: number;
  coverageLevel?: string[];
  networkType?: string[];
  hasFeature?: string[];
}

/**
 * Comparison Types
 */
export interface PlanComparisonItem {
  planId: string;
  selected: boolean;
  addedAt: Date;
}

export interface ComparisonState {
  items: PlanComparisonItem[];
  maxItems: number;
  canAdd: boolean;
}

/**
 * Analytics/Tracking Types
 */
export interface UserAction {
  type: string;
  timestamp: Date;
  data?: Record<string, unknown>;
}

export interface CalculatorSession {
  sessionId: string;
  startTime: Date;
  endTime?: Date;
  completedSteps: number[];
  selectedPlan?: string;
  userActions: UserAction[];
}

/**
 * Error Handling Types
 */
export interface AppError {
  code: string;
  message: string;
  details?: string;
  timestamp: Date;
}

export enum ErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  DATA_ERROR = 'DATA_ERROR',
  NETWORK_ERROR = 'NETWORK_ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

/**
 * Loading States
 */
export interface LoadingState {
  isLoading: boolean;
  message?: string;
  progress?: number; // 0-100
}

/**
 * Toast/Notification Types
 */
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
  dismissible?: boolean;
}

/**
 * Local Storage Types
 */
export interface StoredProfile {
  profile: string; // JSON stringified UserProfile
  version: string;
  savedAt: string;
}

/**
 * Export Types
 */
export interface ExportData {
  userProfile: string; // JSON
  recommendations: string; // JSON
  exportDate: string;
  format: 'json' | 'csv' | 'pdf';
}

/**
 * Feature Flags
 */
export interface FeatureFlags {
  enableComparison: boolean;
  enablePdfExport: boolean;
  enableSaveProfile: boolean;
  enableAdvancedFilters: boolean;
  enableChat: boolean;
}
