import React from 'react';

interface EscapelessLogoProps {
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
  subtitle?: string;
  className?: string;
}

/**
 * Crisp typographic SVG wordmark matching the ESCAPELESS family identity:
 * "ESCAPE" in cool slate (#5C6E83) + "LESS" in emerald-teal (#10A37F),
 * with optional compact CEFR descriptor underneath for the frozen header.
 */
export const EscapelessLogo: React.FC<EscapelessLogoProps> = ({
  size = 'md',
  inverted = false,
  subtitle,
  className = '',
}) => {
  const heightClass =
    size === 'sm' ? 'h-4' : size === 'lg' ? 'h-7' : 'h-5 sm:h-[22px]';

  return (
    <span className={`inline-flex flex-col items-start leading-none select-none ${className}`}>
      <svg
        viewBox="0 0 286 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="ESCAPELESS"
        className={`${heightClass} w-auto shrink-0`}
      >
        <text
          x="0"
          y="34"
          fontFamily="'Be Vietnam Pro', system-ui, -apple-system, sans-serif"
          fontSize="40"
          fontWeight="600"
          letterSpacing="1.2"
        >
          <tspan
            className={
              inverted
                ? 'fill-slate-300'
                : 'fill-[#5C6E83] dark:fill-slate-300'
            }
          >
            ESCAPE
          </tspan>
          <tspan
            className={
              inverted
                ? 'fill-emerald-400'
                : 'fill-[#10A37F] dark:fill-emerald-400'
            }
          >
            LESS
          </tspan>
        </text>
      </svg>
      {subtitle && (
        <span className="mt-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-slate-500 dark:text-slate-400 whitespace-nowrap">
          {subtitle}
        </span>
      )}
    </span>
  );
};
