# 🚀 Setup Guide - FedHealth Medical Aid Calculator

## Quick Start (5 minutes)

Follow these steps to get the calculator running on your machine.

### Step 1: Prerequisites

Make sure you have installed:
- **Node.js 16+** - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**

Verify installation:
```bash
node --version  # Should show v16 or higher
npm --version   # Should show 8 or higher
```

### Step 2: Extract Files

1. Extract the `fedhealth-complete.zip` file
2. Open Terminal/Command Prompt
3. Navigate to the extracted folder:
   ```bash
   cd fedhealth-complete
   ```

### Step 3: Install Dependencies

Run this command to install all required packages:

```bash
npm install
```

This will install:
- React & React DOM
- TypeScript
- Tailwind CSS
- Lucide React (icons)
- All development tools

**Wait time**: 2-3 minutes

### Step 4: Start the App

Start the development server:

```bash
npm start
```

The app will automatically open in your browser at:
**http://localhost:3000**

### Step 5: Test the Calculator

1. **Step 1**: Enter age, marital status, budget
2. **Step 2**: Select number of children, gap cover
3. **Step 3**: Choose coverage type and needs
4. **Step 4**: View recommended plans!

---

## 🎯 That's It!

The calculator is now running. Try entering different scenarios to see plan recommendations.

---

## 📦 Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized build in the `/build` folder ready for deployment.

---

## 🐛 Troubleshooting

### Error: "Cannot find module"

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: Port 3000 already in use

**Solution:**
```bash
# Kill the process or use a different port
PORT=3001 npm start
```

### Tailwind styles not loading

**Solution:**
1. Check `src/index.css` has these lines:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
2. Restart the dev server

### TypeScript errors

**Solution:**
```bash
npm run type-check
```

This will show any TypeScript errors.

---

## 📁 Project Structure

```
fedhealth-complete/
├── public/               # Static files
├── src/
│   ├── types/           # ✅ Type definitions
│   ├── components/      # ✅ UI components
│   ├── contexts/        # ✅ State management
│   ├── data/            # ✅ Plans & constants
│   ├── utils/           # ✅ Helper functions
│   ├── App.tsx          # ✅ Root component
│   └── index.tsx        # ✅ Entry point
├── package.json         # ✅ Dependencies
├── tsconfig.json        # ✅ TypeScript config
├── tailwind.config.js   # ✅ Tailwind config
└── README.md            # ✅ Documentation
```

**Total Files Created**: 30+ files
**Status**: ✅ All files included and ready to run!

---

## 🎨 Features Included

✅ 4-step wizard interface
✅ 7 FedHealth plans (flexiFED + maxima)
✅ Smart plan matching algorithm
✅ Budget filtering
✅ Family-based pricing
✅ Elect option savings
✅ Gap cover tracking
✅ Responsive design
✅ Full TypeScript support
✅ Tailwind CSS styling

---

## 🔧 Available Commands

```bash
npm start       # Start development server
npm run build   # Build for production
npm test        # Run tests
npm run eject   # Eject from Create React App (⚠️ irreversible)
```

---

## 📞 Need Help?

If you encounter any issues:

1. **Check the README.md** for detailed documentation
2. **Look at error messages** in the terminal
3. **Try clearing cache**: `rm -rf node_modules && npm install`
4. **Verify Node version**: `node --version` (need 16+)

---

## ✅ Deployment Checklist

Before deploying to production:

- [ ] Run `npm run build` successfully
- [ ] Test all 4 wizard steps
- [ ] Verify all 7 plans display correctly
- [ ] Check responsive design (mobile/tablet)
- [ ] Test matching algorithm with different scenarios
- [ ] Verify contact links work
- [ ] Check TypeScript compiles (`npm run type-check`)

---

## 🌐 Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Drag `/build` folder to Netlify
2. Or connect Git repository

### Traditional Hosting
1. Run `npm run build`
2. Upload `/build` folder to your server
3. Configure server to serve `index.html` for all routes

---

**🎉 Congratulations! Your FedHealth Calculator is ready!**
