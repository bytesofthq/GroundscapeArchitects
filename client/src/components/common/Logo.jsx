import React from 'react';

/**
 * Groundscape Design Studio Logo Component
 * High-quality responsive SVG representation of the architectural set-square and ruler logo.
 */
const Logo = ({ className = 'h-10 w-10', strokeWidth = 3, ...props }) => {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Set-Square Outer Frame - Segment 1 (Vertical Left, Slanted Top, Vertical Right Top) */}
      <path
        d="M 25 80 L 25 38 C 25 34 27 32 30 31 L 80 12 C 83 11 85 13 85 16 L 85 62"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Set-Square Outer Frame - Segment 2 (Vertical Right Bottom, after the gap) */}
      <path
        d="M 85 72 L 85 96"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Inner Wedge (Parallel Top-Slant & Crossing Line passing through the vertical line's gap) */}
      <path
        d="M 78 17 L 32 43 L 105 77"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ruler Scale on the Right (Thin vertical line and tick marks) */}
      {/* Thin vertical line */}
      <line
        x1="93"
        y1="14"
        x2="93"
        y2="86"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.6}
        strokeLinecap="round"
      />

      {/* Tick Marks */}
      {/* y = 14: long */}
      <line x1="93" y1="14" x2="101" y2="14" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 20: short */}
      <line x1="93" y1="20" x2="97" y2="20" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 26: short */}
      <line x1="93" y1="26" x2="97" y2="26" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 32: short */}
      <line x1="93" y1="32" x2="97" y2="32" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 38: short */}
      <line x1="93" y1="38" x2="97" y2="38" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 44: long */}
      <line x1="93" y1="44" x2="101" y2="44" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 50: short */}
      <line x1="93" y1="50" x2="97" y2="50" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 56: short */}
      <line x1="93" y1="56" x2="97" y2="56" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 62: short */}
      <line x1="93" y1="62" x2="97" y2="62" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 68: short */}
      <line x1="93" y1="68" x2="97" y2="68" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 74: long */}
      <line x1="93" y1="74" x2="101" y2="74" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 80: short */}
      <line x1="93" y1="80" x2="97" y2="80" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
      {/* y = 86: long */}
      <line x1="93" y1="86" x2="101" y2="86" stroke="currentColor" strokeWidth={strokeWidth * 0.6} strokeLinecap="round" />
    </svg>
  );
};

export default Logo;
