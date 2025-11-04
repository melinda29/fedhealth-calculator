/**
 * Footer Component
 * Contact information and links
 */

import React from 'react';
import { APP_CONFIG } from '../../data/constants';

const Footer: React.FC = () => {
  return (
    <div className="text-center mt-8 text-gray-600 text-sm">
      <p>
        Need help? Call{' '}
        <a
          href={`tel:${APP_CONFIG.contactPhone}`}
          className="font-semibold text-blue-600 hover:underline"
        >
          {APP_CONFIG.contactPhone}
        </a>{' '}
        or visit{' '}
        <a
          href={`https://${APP_CONFIG.website}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-blue-600 hover:underline"
        >
          {APP_CONFIG.website}
        </a>
      </p>
    </div>
  );
};

export default Footer;
