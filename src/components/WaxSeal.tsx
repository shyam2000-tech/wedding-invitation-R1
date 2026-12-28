interface WaxSealProps {
  className?: string;
}

/**
 * Tactile sculpted antique champagne-gold botanical medallion seal
 * featuring an 8-petal Moorish rosette crest (zero names or initials).
 */
export function WaxSeal({ className = '' }: WaxSealProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-full w-full select-none ${className}`}
    >
      <defs>
        <radialGradient id="medallionOuter" cx="32%" cy="24%" r="76%">
          <stop offset="0%" stopColor="#EAD2A0" />
          <stop offset="30%" stopColor="#BF9B5B" />
          <stop offset="68%" stopColor="#8A6934" />
          <stop offset="100%" stopColor="#563F1C" />
        </radialGradient>
        <radialGradient id="medallionWell" cx="62%" cy="68%" r="68%">
          <stop offset="0%" stopColor="#C9A668" />
          <stop offset="56%" stopColor="#92703A" />
          <stop offset="100%" stopColor="#5E451F" />
        </radialGradient>
        <linearGradient id="medallionRim" x1="12%" y1="8%" x2="88%" y2="92%">
          <stop offset="0%" stopColor="#FFF4DA" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#C9A462" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#3E2C12" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="medallionGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF9EC" />
          <stop offset="100%" stopColor="#E4C68B" />
        </linearGradient>
      </defs>

      {/* Organic scalloped molten gold perimeter */}
      <path
        d="M60 5
           C69 3.5, 76 9.5, 84 11.5
           C92 13.5, 100 20.5, 104 29.5
           C108 38.5, 114.5 46, 113.5 57
           C112.5 68, 110.5 77.5, 104.5 85.5
           C98.5 93.5, 92.5 102.5, 82.5 106.5
           C72.5 110.5, 65 115.5, 55 113.5
           C45 111.5, 34.5 109.5, 26.5 102.5
           C18.5 95.5, 11 86.5, 8.5 75.5
           C6 64.5, 4.5 55, 8.5 45
           C12.5 35, 16.5 25, 25.5 18
           C34.5 11, 49 6.8, 60 5 Z"
        fill="url(#medallionOuter)"
      />

      {/* Upper-left sunlit specular arc */}
      <path
        d="M21 30 C28 18, 43 10, 59 9 C75 8, 91 16, 99 29"
        stroke="#FFF4DA"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.58"
      />

      {/* Sculpted raised rim ring */}
      <circle
        cx="60"
        cy="60"
        r="43"
        fill="none"
        stroke="url(#medallionRim)"
        strokeWidth="2.5"
      />

      {/* Recessed inner antique well */}
      <circle cx="60" cy="60" r="39" fill="url(#medallionWell)" />

      {/* Delicate beaded border ring */}
      <circle
        cx="60"
        cy="60"
        r="34.5"
        fill="none"
        stroke="#F0DAB0"
        strokeWidth="0.9"
        strokeDasharray="1.8 3.2"
        opacity="0.82"
      />

      {/* Debossed hairline shadow ring */}
      <circle
        cx="60"
        cy="60"
        r="31.5"
        fill="none"
        stroke="#3E2D13"
        strokeWidth="0.85"
        opacity="0.48"
      />

      {/* Debossed shadow behind central 8-petal rosette */}
      <g transform="translate(60 61.2)" fill="#3A2911" opacity="0.46">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <path
            key={angle}
            d="M0 -4 C4 -10, 4.5 -18.5, 0 -24 C-4.5 -18.5, -4 -10, 0 -4 Z"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="6" />
      </g>

      {/* Raised champagne-gold 8-petal Moorish floral rosette */}
      <g transform="translate(60 59.8)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <path
            key={angle}
            d="M0 -4 C4 -10, 4.5 -18.5, 0 -24 C-4.5 -18.5, -4 -10, 0 -4 Z"
            transform={`rotate(${angle})`}
            fill="url(#medallionGold)"
            stroke="#7B5C2B"
            strokeWidth="0.55"
            opacity="0.95"
          />
        ))}
        {/* Delicate outer bud dots between petals */}
        {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((angle) => (
          <circle
            key={angle}
            cx="0"
            cy="-25.5"
            r="1.35"
            transform={`rotate(${angle})`}
            fill="#F6E5C1"
            opacity="0.88"
          />
        ))}
        {/* Center carved pearl ring */}
        <circle cx="0" cy="0" r="7" fill="#856532" stroke="#F6E5C1" strokeWidth="1" />
        <circle cx="0" cy="0" r="3.4" fill="url(#medallionGold)" />
      </g>
    </svg>
  );
}
