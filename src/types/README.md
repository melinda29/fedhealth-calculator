# Type Definitions

This folder contains all TypeScript type definitions for the Medical Aid Selector application.

## 📁 File Structure

```
types/
├── plan.types.ts      # Medical aid plan structures
├── user.types.ts      # User profile and form data
├── common.types.ts    # Shared utility types
└── index.ts           # Central exports
```

## 📚 Type Categories

### 1. **Plan Types** (`plan.types.ts`)

Defines the structure of medical aid plans, their benefits, and pricing.

**Key Types:**
- `MedicalAidPlan` - Complete plan structure
- `HospitalCoverage` - Hospital benefits
- `DayToDayBenefits` - Daily medical benefits
- `PlanPricing` - Cost structure
- `PlanMatchResult` - Matching results

**Usage Example:**
```typescript
import { MedicalAidPlan, PlanProvider, PlanTier } from '@/types';

const plan: MedicalAidPlan = {
  id: 'discovery-essential-saver',
  name: 'Essential Saver',
  provider: PlanProvider.DISCOVERY,
  tier: PlanTier.BASIC,
  // ... more fields
};
```

### 2. **User Types** (`user.types.ts`)

Defines user profile data collected through the wizard steps.

**Key Types:**
- `UserProfile` - Complete user profile
- `PersonalInfo` - Personal details (age, income, etc.)
- `FamilyDetails` - Dependents information
- `MedicalNeeds` - Health conditions and needs
- `CoveragePreferences` - User preferences

**Usage Example:**
```typescript
import { UserProfile, AgeGroup, IncomeRange } from '@/types';

const profile: UserProfile = {
  personalInfo: {
    ageGroup: AgeGroup.ADULT,
    incomeRange: IncomeRange.MEDIUM,
    employmentStatus: EmploymentStatus.EMPLOYED,
  },
  familyDetails: {
    hasSpouse: true,
    numberOfChildren: 2,
    dependents: [],
  },
  // ... more fields
};
```

### 3. **Common Types** (`common.types.ts`)

Shared types used across components and utilities.

**Key Types:**
- `MatchingCriteria` - Algorithm weighting
- `WizardStep` - Stepper/wizard steps
- `ButtonProps`, `CardProps` - Component props
- `FilterOptions`, `SortOption` - Filtering/sorting
- `AppError`, `LoadingState` - State management

**Usage Example:**
```typescript
import { ButtonProps, WizardStep, SortOption } from '@/types';

// Button component
const MyButton: React.FC<ButtonProps> = ({ children, variant, ...props }) => {
  return <button {...props}>{children}</button>;
};

// Wizard steps
const steps: WizardStep[] = [
  { id: 1, title: 'Personal Info', isComplete: true, isActive: false, canNavigate: true },
  { id: 2, title: 'Family Details', isComplete: false, isActive: true, canNavigate: false },
];
```

## 🎯 Import Patterns

### Centralized Import (Recommended)
```typescript
import { 
  MedicalAidPlan, 
  UserProfile, 
  ButtonProps,
  PlanProvider,
  AgeGroup 
} from '@/types';
```

### Direct Import (For Specific Cases)
```typescript
import { MedicalAidPlan } from '@/types/plan.types';
import { UserProfile } from '@/types/user.types';
```

## 🔧 Enums vs String Literals

We use **enums** for:
- Consistent values across the app
- Better IDE autocomplete
- Compile-time checking

**Available Enums:**
- `PlanProvider` - Medical aid providers
- `PlanTier` - Basic, Mid-Range, Comprehensive
- `NetworkType` - Network, Non-Network, Hybrid
- `AgeGroup` - Age categories
- `EmploymentStatus` - Employment types
- `IncomeRange` - Income brackets
- `CoverageLevel` - Coverage preferences
- `HealthStatus` - Health condition status
- `SortOption` - Sorting methods
- `NavigationDirection` - Wizard navigation
- `ErrorCode` - Error types

## ✅ Type Safety Best Practices

### 1. Always Use Types for Function Parameters
```typescript
// ✅ Good
function calculateCost(plan: MedicalAidPlan, family: FamilyDetails): number {
  // ...
}

// ❌ Bad
function calculateCost(plan: any, family: any): number {
  // ...
}
```

### 2. Use Partial for Updates
```typescript
// ✅ Good - allows partial updates
function updateProfile(updates: Partial<UserProfile>): void {
  // ...
}

// ❌ Bad - requires all fields
function updateProfile(profile: UserProfile): void {
  // ...
}
```

### 3. Use Enums for Constants
```typescript
// ✅ Good
if (plan.provider === PlanProvider.DISCOVERY) {
  // ...
}

// ❌ Bad
if (plan.provider === 'Discovery Health') {
  // ...
}
```

### 4. Type Component Props
```typescript
// ✅ Good
interface PlanCardProps {
  plan: MedicalAidPlan;
  onSelect: (planId: string) => void;
  isSelected: boolean;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, onSelect, isSelected }) => {
  // ...
};
```

## 🔄 Extending Types

If you need to add new properties:

```typescript
// Extend existing type
interface ExtendedPlan extends MedicalAidPlan {
  customField: string;
}

// Combine types
type PlanWithMatch = MedicalAidPlan & PlanMatchResult;

// Pick specific fields
type PlanSummary = Pick<MedicalAidPlan, 'id' | 'name' | 'provider'>;

// Omit fields
type PlanWithoutPricing = Omit<MedicalAidPlan, 'pricing'>;
```

## 📝 Adding New Types

When adding new types:

1. **Choose the correct file:**
   - Plan-related → `plan.types.ts`
   - User-related → `user.types.ts`
   - Shared/utility → `common.types.ts`

2. **Export from index.ts:**
```typescript
export type { YourNewType } from './your-file.types';
```

3. **Document with JSDoc:**
```typescript
/**
 * Describes what this type represents
 * @example
 * const example: YourType = { ... };
 */
export interface YourType {
  field: string;
}
```

## 🧪 Type Testing

Verify types compile correctly:

```bash
npm run type-check
# or
tsc --noEmit
```

## 📖 Related Documentation

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
