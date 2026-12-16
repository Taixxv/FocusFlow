import React from 'react';
import { ThemeMode } from '../types';

export const LogoMark: React.FC<{ theme: ThemeMode; size?: number }> = ({
  theme,
  size = 20,
}) => {
  const strokeColor = theme === 'editorial' ? '#111111' : '#BA1A1A';
  const dotColor = theme === 'editorial' ? '#C83E58' : '#10B981';

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M12 7.5V12L15 14"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="5.5" r="2.5" fill={dotColor} />
    </svg>
  );
};
