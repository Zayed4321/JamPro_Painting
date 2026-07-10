import React from "react";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  lightBackground?: boolean;
}

export default function Logo({ className = "", showTagline = true, lightBackground = true }: LogoProps) {
  // If lightBackground is true, use primary dark blue (#032C55) for dark elements.
  // If false (e.g. in the footer), use white (#FFFFFF) so they are visible on dark blue.
  const darkBlue = "#032C55";
  const primaryColor = lightBackground ? darkBlue : "#FFFFFF";
  const lightBlue = "#0662B9";
  const gold = "#D49A17";

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* SVG Icon */}
      <svg
        viewBox="0 0 400 240"
        className="w-auto h-24 md:h-28 drop-shadow-sm"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Roof Structure */}
        {/* Chimney & Left Roof Side (Primary color: Dark Blue or White depending on background) */}
        <path
          d="M 120 120 L 70 120 L 70 95 L 85 95 L 85 106 L 200 45 L 210 45 L 210 57 L 200 57 L 120 120 Z"
          fill={primaryColor}
        />
        {/* Right Roof Side (Gold) */}
        <path
          d="M 200 45 L 200 57 L 290 120 L 340 120 L 210 45 Z"
          fill={gold}
        />

        {/* Window - 4 Panes (Gold) */}
        <rect x="180" y="80" width="16" height="16" fill={gold} />
        <rect x="200" y="80" width="16" height="16" fill={gold} />
        <rect x="180" y="100" width="16" height="16" fill={gold} />
        <rect x="200" y="100" width="16" height="16" fill={gold} />

        {/* Paint Roller (Blue) */}
        {/* Roller Cylinder */}
        <rect
          x="265"
          y="70"
          width="48"
          height="18"
          rx="3"
          fill={lightBlue}
          transform="rotate(28, 289, 79)"
        />
        {/* Roller Frame / Handle */}
        <path
          d="M 285 90 L 310 102 L 315 100 L 315 118 L 305 118 L 305 136 L 295 136 L 295 118 L 285 118 Z"
          fill={lightBlue}
          transform="rotate(28, 295, 110)"
        />

        {/* Text JAMPRO */}
        <text
          x="200"
          y="185"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="900"
          fontSize="48"
          letterSpacing="-1.5"
        >
          <tspan fill={primaryColor}>JAM</tspan>
          <tspan fill={lightBlue}>PRO</tspan>
        </text>

        {/* Subtitle - PAINTING & PLASTERING LTD */}
        {/* Gold dashes */}
        <line x1="30" y1="205" x2="60" y2="205" stroke={gold} strokeWidth="3" />
        <text
          x="200"
          y="210"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="bold"
          fontSize="17.5"
          letterSpacing="1"
          fill={primaryColor}
        >
          PAINTING & PLASTERING LTD
        </text>
        <line x1="340" y1="205" x2="370" y2="205" stroke={gold} strokeWidth="3" />

        {/* Tagline - QUALITY FINISH. LASTING IMPRESSION. */}
        {showTagline && (
          <text
            x="200"
            y="232"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="bold"
            fontSize="12.5"
            letterSpacing="2.5"
            fill={gold}
          >
            QUALITY FINISH. LASTING IMPRESSION.
          </text>
        )}
      </svg>
    </div>
  );
}
