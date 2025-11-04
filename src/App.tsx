/**
 * App Component
 * Root component that provides context and renders the calculator
 */

import React from 'react';
import { UserProfileProvider } from './contexts/UserProfileContext';
import MedicalAidCalculator from './components/MedicalAidCalculator';

const App: React.FC = () => {
  return (
    <UserProfileProvider>
      <MedicalAidCalculator />
    </UserProfileProvider>
  );
};

export default App;
