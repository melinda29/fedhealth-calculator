# FedHealth Medical Aid Calculator

A React + TypeScript + Tailwind CSS application to help users find the perfect FedHealth medical aid plan based on their needs.

## 🎯 Features

- **4-Step Wizard** - Easy-to-use interface
- **7 FedHealth Plans** - flexiFED and maxima options
- **Smart Matching** - AI-powered plan recommendations
- **Budget Filtering** - Find plans within your budget
- **Family Pricing** - Accurate pricing for your family structure
- **Elect Options** - See savings with Elect pricing
- **Fully Typed** - Complete TypeScript support
- **Responsive Design** - Works on all devices

## 📦 Quick Start

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── types/              # TypeScript type definitions
├── components/
│   ├── common/        # Reusable UI components
│   ├── steps/         # Wizard step components
│   ├── plans/         # Plan display components
│   ├── layout/        # Layout components
│   └── MedicalAidCalculator.tsx
├── contexts/          # React Context for state management
├── data/              # Static data (plans, constants)
├── utils/             # Utility functions
└── hooks/             # Custom React hooks
```

## 🎨 Technology Stack

- **React 18** - UI framework
- **TypeScript 4.9** - Type safety
- **Tailwind CSS 3** - Styling
- **Lucide React** - Icons

## 📊 Available Plans

### flexiFED Series
1. **flexiFEDSavvy** - R1,055/month (singles under 35)
2. **flexiFED 1** - from R1,953/month
3. **flexiFED 2** - from R2,835/month (maternity focus)
4. **flexiFED 3** - from R3,236/month
5. **flexiFED 4** - from R4,330/month

### maxima Series
6. **maxima EXEC** - from R10,719/month
7. **maxima PLUS** - from R16,937/month

## 🧪 Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run type-check` - Check TypeScript types

### Environment Setup

The app uses path aliases for clean imports:

```typescript
import { FedHealthPlan } from '@/types';
import { Button } from '@/components/common/Button';
import { useUserProfile } from '@/contexts/UserProfileContext';
```

## 🎯 How It Works

### 1. User Profile Collection
- Step 1: Age, marital status, budget
- Step 2: Number of children, gap cover needs
- Step 3: Coverage type, special healthcare needs

### 2. Plan Matching Algorithm
- Filters plans by hard requirements (age, family size, budget)
- Scores plans based on user needs
- Ranks plans by match score
- Marks top plan as "Best Match"

### 3. Results Display
- Shows recommended plans
- Displays monthly and annual pricing
- Highlights key benefits
- Shows match reasons
- Provides contact information

## 🔧 Customization

### Adding New Plans

Edit `src/data/plansData.ts`:

```typescript
{
  id: 'new-plan',
  name: 'New Plan Name',
  planFamily: PlanFamily.FLEXIFED,
  tier: PlanTier.BASIC,
  pricing: { /* ... */ },
  // ... more fields
}
```

### Adjusting Matching Logic

Edit `src/utils/planMatchingAlgorithm.ts` to change scoring weights or add new criteria.

### Styling

Tailwind configuration in `tailwind.config.js`. Custom animations in component styles.

## 📞 FedHealth Contact

- **Phone**: 0860 002 153
- **Website**: fedhealth.co.za

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For internal use only.

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

```bash
# Check TypeScript configuration
npm run type-check
```

### Tailwind Not Working

1. Check `tailwind.config.js` content paths
2. Verify `index.css` has `@tailwind` directives
3. Restart development server

## 📚 Documentation

See `/docs` folder for additional documentation:
- Type definitions guide
- Component API reference
- Algorithm documentation

## ✅ Checklist Before Deployment

- [ ] All tests passing
- [ ] TypeScript compiles without errors
- [ ] Build completes successfully
- [ ] Responsive design tested
- [ ] All 7 plans displaying correctly
- [ ] Matching algorithm verified
- [ ] Contact links working
- [ ] Performance optimized

---

**Built with ❤️ for FedHealth**
