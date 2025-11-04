/**
 * Header Component
 * Application header with branding
 */

import React from 'react';
import { Calculator } from 'lucide-react';
import { APP_CONFIG } from '../../data/constants';

const Header: React.FC = () => {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-full mb-4">
        <Calculator className="w-5 h-5" />
        <span className="font-semibold">FedHealth Plan Selector</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
        Find Your Perfect Medical Aid Plan
      </h1>
      <p className="text-gray-600 text-lg">
        Compare flexiFED and maxima options to find the best match for you
      </p>
    </div>
  );
};

export default Header;
