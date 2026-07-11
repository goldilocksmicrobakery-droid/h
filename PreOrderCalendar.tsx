import React from 'react';

interface BakeryLogoProps {
  className?: string;
  showText?: boolean;
  textColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const BakeryLogo: React.FC<BakeryLogoProps> = ({
  className = '',
  showText = true,
  textColor = 'text-brand-cocoa',
  size = 'md',
}) => {
  // Determine sizes
  const dims = {
    sm: { svg: 'w-10 h-10', text: 'text-sm' },
    md: { svg: 'w-16 h-16', text: 'text-lg font-bold tracking-[0.15em]' },
    lg: { svg: 'w-24 h-24', text: 'text-2xl font-bold tracking-[0.2em]' },
    xl: { svg: 'w-36 h-36', text: 'text-4xl font-bold tracking-[0.25em]' },
  }[size];

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Exact braided bread logo in high fidelity vector */}
      <svg
        className={`${dims.svg}`}
        viewBox="0 0 160 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Peach Background Circle/Pill to match user's image background */}
        <rect
          x="10"
          y="10"
          width="140"
          height="180"
          rx="70"
          fill="#F5C59F"
          opacity="0.3"
        />

        {/* The Braided Challah Bread Shape */}
        <g stroke="#5C2D11" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
          {/* Lobe 1 - Top Left */}
          <path
            d="M 80 40 C 65 35, 50 45, 50 60 C 50 75, 65 90, 80 95"
            fill="#FF9B05"
          />
          {/* Lobe 2 - Top Right */}
          <path
            d="M 80 40 C 95 35, 110 45, 110 60 C 110 75, 95 90, 80 95"
            fill="#FFAE34"
          />
          
          {/* Lobe 3 - Mid Left */}
          <path
            d="M 80 85 C 60 80, 45 95, 45 110 C 45 125, 60 140, 80 145"
            fill="#FF8500"
          />
          {/* Lobe 4 - Mid Right */}
          <path
            d="M 80 85 C 100 80, 115 95, 115 110 C 115 125, 100 140, 80 145"
            fill="#FF9B05"
          />
          
          {/* Lobe 5 - Bottom Left */}
          <path
            d="M 80 135 C 65 130, 55 140, 55 150 C 55 160, 65 170, 80 175"
            fill="#E28743"
          />
          {/* Lobe 6 - Bottom Right */}
          <path
            d="M 80 135 C 95 130, 105 140, 105 150 C 105 160, 95 170, 80 175"
            fill="#FFAE34"
          />

          {/* Center braiding overlay contours to give depth */}
          <path d="M 80 40 L 80 175" stroke="#5C2D11" strokeWidth="8" />
          <path d="M 50 60 C 65 65, 75 75, 80 85" stroke="#5C2D11" strokeWidth="6" />
          <path d="M 110 60 C 95 65, 85 75, 80 85" stroke="#5C2D11" strokeWidth="6" />
          <path d="M 45 110 C 60 115, 75 125, 80 135" stroke="#5C2D11" strokeWidth="6" />
          <path d="M 115 110 C 100 115, 85 125, 80 135" stroke="#5C2D11" strokeWidth="6" />
        </g>
      </svg>

      {showText && (
        <div className="text-center mt-2">
          <span
            className={`font-serif uppercase ${textColor} ${dims.text} tracking-[0.18em] block leading-none font-semibold`}
          >
            Goldilocks
          </span>
          <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-brand-honey mt-1 block font-medium">
            Microbakery
          </span>
        </div>
      )}
    </div>
  );
};
