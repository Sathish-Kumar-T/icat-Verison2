import React from 'react';

export const WingedArrow: React.FC<{ className?: string }> = ({
  className = 'icat-btn-arrow',
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.5 17.5L17.5 6.5M17.5 6.5H8.25M17.5 6.5V15.75"
      stroke="currentColor"
      strokeWidth="2.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
