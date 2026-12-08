import React from 'react';

interface EscapelessLogoProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
  className?: string;
}

/**
 * Crisp typographic SVG wordmark faithfully matching the uploaded ESCAPELESS brand logo:
 * "ESCAPE" in cool slate blue (#5C6E83) + "LESS" in emerald-teal (#10A37F).
 */
export const EscapelessLogo: React.FC<EscapelessLogoProps> = ({
  size = 'md',
  inverted = false,
  className = '',
}) => {
  const heightClass =
    size === 'sm' ? 'h-4' : size === 'lg' ? 'h-7' : 'h-5';

  const escapeColor = inverted ? '#CBD5E1' : '#5C6E83';
  const lessColor = inverted ? '#34D399' : '#10A37F';

  return (
    <svg
      viewBox="0 0 286 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ESCAPELESS"
      className={`${heightClass} w-auto shrink-0 select-none ${className}`}
    >
      <text
        x="0"
        y="34"
        fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
        fontSize="40"
        fontWeight="600"
        letterSpacing="1.2"
      >
        <tspan fill={escapeColor}>ESCAPE</tspan>
        <tspan fill={lessColor}>LESS</tspan>
      </text>
    </svg>
  );
};
