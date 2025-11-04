/**
 * User Profile Context
 * Manages user profile state across the wizard
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  UserProfile,
  UserProfileContextValue,
  MaritalStatus,
  CoverageType,
  SpecialNeed,
  StepValidation,
} from '../types';
import { validateStep } from '../utils/validators';
import { APP_CONFIG } from '../data/constants';

// Default profile
const defaultProfile: UserProfile = {
  age: 25,
  maritalStatus: 'single',
  budget: null,
  numberOfChildren: 0,
  needsGapCover: false,
  coverageType: 'hospital-and-day-to-day',
  specialNeeds: [],
  currentStep: 1,
  completedSteps: [],
};

// Create context
const UserProfileContext = createContext<UserProfileContextValue | undefined>(undefined);

// Provider component
export const UserProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  // Update functions
  const updateAge = useCallback((age: number) => {
    setProfile((prev) => ({ ...prev, age }));
  }, []);

  const updateMaritalStatus = useCallback((status: MaritalStatus) => {
    setProfile((prev) => ({ ...prev, maritalStatus: status }));
  }, []);

  const updateBudget = useCallback((budget: number | null) => {
    setProfile((prev) => ({ ...prev, budget }));
  }, []);

  const updateNumberOfChildren = useCallback((count: number) => {
    setProfile((prev) => ({ ...prev, numberOfChildren: count }));
  }, []);

  const updateNeedsGapCover = useCallback((needs: boolean) => {
    setProfile((prev) => ({ ...prev, needsGapCover: needs }));
  }, []);

  const updateCoverageType = useCallback((type: CoverageType) => {
    setProfile((prev) => ({ ...prev, coverageType: type }));
  }, []);

  const toggleSpecialNeed = useCallback((need: SpecialNeed) => {
    setProfile((prev) => ({
      ...prev,
      specialNeeds: prev.specialNeeds.includes(need)
        ? prev.specialNeeds.filter((n) => n !== need)
        : [...prev.specialNeeds, need],
    }));
  }, []);

  // Navigation functions
  const setCurrentStep = useCallback((step: number) => {
    if (step >= 1 && step <= APP_CONFIG.totalSteps) {
      setProfile((prev) => ({ ...prev, currentStep: step }));
    }
  }, []);

  const nextStep = useCallback(() => {
    setProfile((prev) => {
      const newStep = Math.min(prev.currentStep + 1, APP_CONFIG.totalSteps);
      return {
        ...prev,
        currentStep: newStep,
        completedSteps: Array.from(new Set([...prev.completedSteps, prev.currentStep])),
      };
    });
  }, []);

  const prevStep = useCallback(() => {
    setProfile((prev) => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 1),
    }));
  }, []);

  const markStepComplete = useCallback((step: number) => {
    setProfile((prev) => ({
      ...prev,
      completedSteps: Array.from(new Set([...prev.completedSteps, step])),
    }));
  }, []);

  // Utility functions
  const resetProfile = useCallback(() => {
    setProfile(defaultProfile);
  }, []);

  const validateCurrentStep = useCallback((): StepValidation => {
    return validateStep(profile.currentStep, profile);
  }, [profile]);

  const contextValue: UserProfileContextValue = {
    profile,
    updateAge,
    updateMaritalStatus,
    updateBudget,
    updateNumberOfChildren,
    updateNeedsGapCover,
    updateCoverageType,
    toggleSpecialNeed,
    setCurrentStep,
    nextStep,
    prevStep,
    markStepComplete,
    resetProfile,
    validateCurrentStep,
  };

  return (
    <UserProfileContext.Provider value={contextValue}>
      {children}
    </UserProfileContext.Provider>
  );
};

// Custom hook to use the context
export const useUserProfile = (): UserProfileContextValue => {
  const context = useContext(UserProfileContext);
  if (!context) {
    throw new Error('useUserProfile must be used within UserProfileProvider');
  }
  return context;
};

export default UserProfileContext;
