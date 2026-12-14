import React from 'react';

interface RCMonogramProps {
  className?: string;
  size?: number;
  animate?: boolean;
}

/**
 * Original geometric RC monogram representing interconnected systems,
 * engineering precision, and continuous evolution.
 */
export const RCMonogram: React.FC<RCMonogramProps> = ({
  className = '',
  size = 36,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Ritesh Chaturvedi Monogram"
    >
      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="10"
        className="stroke-[var(--border-strong)] fill-[var(--bg-surface)]"
        strokeWidth="1.5"
      />
      {/* Subtle internal circuit node lines */}
      <path
        d="M12 18H16M12 46H16M48 18H52M48 46H52"
        className="stroke-[var(--border-strong)]"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
      {/* Geometric R */}
      <path
        d="M17 45V19H28.5C33 19 36 21.8 36 26C36 30.2 33 33 28.5 33H22.5L34.5 45"
        className="stroke-[var(--text-primary)]"
        strokeWidth="3.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Interconnected open C with emerald system node */}
      <path
        d="M49 23.5C46.5 20.5 42.5 19.5 39 21.5C35.5 23.5 34.5 27.5 34.5 32C34.5 36.5 35.5 40.5 39 42.5C42.5 44.5 46.5 43.5 49 40.5"
        className="stroke-[var(--accent)]"
        strokeWidth="3.4"
        strokeLinecap="square"
      />
      <circle cx="49" cy="23.5" r="2.6" className="fill-[var(--accent)]" />
      <circle cx="49" cy="40.5" r="2.2" className="fill-[var(--accent-secondary)]" />
    </svg>
  );
};
