/**
 * Medical Aid Calculator
 * Main component that orchestrates the wizard
 */

import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useUserProfile } from '../contexts/UserProfileContext';
import { canProceedToNextStep } from '../utils/validators';
import { WIZARD_STEPS } from '../data/constants';

// Layout components
import Header from './layout/Header';
import Footer from './layout/Footer';

// Common components
import ProgressBar from './common/ProgressBar';
import Button from './common/Button';

// Step components
import PersonalInfoStep from './steps/PersonalInfoStep';
import FamilyDetailsStep from './steps/FamilyDetailsStep';
import CoverageStep from './steps/CoverageStep';
import ResultsStep from './steps/ResultsStep';

const MedicalAidCalculator: React.FC = () => {
  const { profile, nextStep, prevStep, setCurrentStep, resetProfile } = useUserProfile();

  // Map wizard steps to component state
  const wizardSteps = WIZARD_STEPS.map((step) => ({
    ...step,
    isComplete: profile.completedSteps.includes(step.id),
    isActive: profile.currentStep === step.id,
    canNavigate: step.id <= profile.currentStep || profile.completedSteps.includes(step.id),
  }));

  // Check if user can proceed to next step
  const canGoNext = canProceedToNextStep(profile.currentStep, profile);

  // Handle next button click
  const handleNext = () => {
    if (canGoNext) {
      nextStep();
    }
  };

  // Handle step click from progress bar
  const handleStepClick = (stepId: number) => {
    setCurrentStep(stepId);
  };

  // Handle start over
  const handleStartOver = () => {
    resetProfile();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <Header />

        {/* Progress Bar */}
        <ProgressBar
          steps={wizardSteps}
          currentStep={profile.currentStep}
          onStepClick={handleStepClick}
        />

        {/* Main Content Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          {/* Render current step */}
          {profile.currentStep === 1 && <PersonalInfoStep />}
          {profile.currentStep === 2 && <FamilyDetailsStep />}
          {profile.currentStep === 3 && <CoverageStep />}
          {profile.currentStep === 4 && <ResultsStep />}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-8 border-t-2 border-gray-100">
            {/* Back Button */}
            {profile.currentStep > 1 && (
              <Button
                onClick={prevStep}
                variant="outline"
                className="flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </Button>
            )}

            {/* Next/Results Button */}
            {profile.currentStep < 4 && (
              <Button
                onClick={handleNext}
                disabled={!canGoNext}
                className="flex items-center gap-2 ml-auto"
              >
                {profile.currentStep === 3 ? 'See Results' : 'Next'}
                <ChevronRight className="w-5 h-5" />
              </Button>
            )}

            {/* Start Over Button (on results page) */}
            {profile.currentStep === 4 && (
              <Button
                onClick={handleStartOver}
                variant="outline"
                className="ml-auto"
              >
                Start Over
              </Button>
            )}
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default MedicalAidCalculator;
