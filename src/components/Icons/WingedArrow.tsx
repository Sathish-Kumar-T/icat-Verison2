import React from 'react';

export const WingedArrow: React.FC<{ className?: string }> = ({
  className = 'icat-btn-arrow',
}) => (
  <svg
    className={className}
    viewBox="0 0 11 11"
    width="12"
    height="12"
    fill="none"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      fill="currentColor"
      d="M2.81 2.46C3.13 2.78 3.5 3.04 3.9 3.22C4.3 3.41 4.73 3.51 5.16 3.53C5.59 3.55 6.01 3.49 6.4 3.35C6.78 3.2 7.13 2.98 7.42 2.69L7.79 3.06C7.5 3.35 7.28 3.7 7.13 4.08C6.99 4.47 6.92 4.89 6.94 5.32C6.97 5.75 7.07 6.18 7.25 6.58C7.44 6.98 7.69 7.36 8.01 7.67L7.66 8.03C6.35 6.72 6.28 5.04 7.12 3.7L3.14 7.69L2.79 7.34L6.78 3.36C5.44 4.2 3.76 4.13 2.45 2.82L2.81 2.46Z"
    />
  </svg>
);
