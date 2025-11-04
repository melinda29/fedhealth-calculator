/**
 * Card Component
 * Container card with optional header and footer
 */

import React from 'react';
import { CardProps } from '../../types';

const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  footer,
  className = '',
  elevated = false,
  hoverable = false,
  onClick,
}) => {
  const baseStyles = 'bg-white rounded-2xl overflow-hidden';
  const shadowStyles = elevated ? 'shadow-2xl' : 'shadow-md';
  const hoverStyles = hoverable ? 'hover:shadow-xl transition-shadow duration-200 cursor-pointer' : '';
  const clickStyles = onClick ? 'cursor-pointer' : '';
  
  const combinedClassName = `
    ${baseStyles}
    ${shadowStyles}
    ${hoverStyles}
    ${clickStyles}
    ${className}
  `.trim().replace(/\s+/g, ' ');
  
  return (
    <div className={combinedClassName} onClick={onClick}>
      {(title || subtitle) && (
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          {title && (
            <h3 className="text-2xl font-bold text-gray-900 mb-1">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-gray-600 text-sm">
              {subtitle}
            </p>
          )}
        </div>
      )}
      
      <div className="p-6">
        {children}
      </div>
      
      {footer && (
        <div className="px-6 pb-6 pt-4 border-t border-gray-100">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
