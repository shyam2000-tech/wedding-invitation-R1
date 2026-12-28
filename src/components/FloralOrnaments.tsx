import type { CSSProperties } from 'react';

interface CornerSprigProps {
  className?: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  animate?: boolean;
}

const POSITION_TRANSFORM: Record<CornerSprigProps['position'], string> = {
  'top-left': '',
  'top-right': 'scale-x-[-1]',
  'bottom-left': 'scale-y-[-1]',
  'bottom-right': 'scale-[-1]',
};

/**
 * Delicate botanical corner sprig in antique bronze line art.
 * Uses pure inline SVG with optional stroke-draw entrance.
 */
export function BotanicalCorner({
  className = '',
  position,
  animate = true,
}: CornerSprigProps) {
  const strokeClass = animate ? 'floral-stroke' : '';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${POSITION_TRANSFORM[position]} ${className}`}
    >
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full text-[#A68959]"
      >
        {/* Main sweeping stem */}
        <path
          d="M12 162 C18 112, 34 68, 72 42 C102 22, 134 14, 166 12"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          className={strokeClass}
          style={{ '--stroke-len': '240' } as CSSProperties}
        />
        {/* Secondary inner tendril */}
        <path
          d="M28 124 C46 106, 62 96, 86 92"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.7"
          className={strokeClass}
          style={{ '--stroke-len': '110', animationDelay: '220ms' } as CSSProperties}
        />
        <path
          d="M78 40 C86 58, 92 72, 92 90"
          stroke="currentColor"
          strokeWidth="0.85"
          strokeLinecap="round"
          opacity="0.65"
          className={strokeClass}
          style={{ '--stroke-len': '80', animationDelay: '300ms' } as CSSProperties}
        />

        {/* Delicate olive/jasmine leaves along stem */}
        <path
          d="M24 114 C10 104, 10 86, 22 76 C30 88, 30 102, 24 114 Z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="currentColor"
          fillOpacity="0.06"
          className={strokeClass}
          style={{ '--stroke-len': '100', animationDelay: '250ms' } as CSSProperties}
        />
        <path
          d="M44 74 C30 62, 34 44, 48 38 C54 52, 52 64, 44 74 Z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="currentColor"
          fillOpacity="0.06"
          className={strokeClass}
          style={{ '--stroke-len': '100', animationDelay: '350ms' } as CSSProperties}
        />
        <path
          d="M52 68 C68 62, 82 68, 86 80 C72 82, 60 78, 52 68 Z"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.05"
          className={strokeClass}
          style={{ '--stroke-len': '95', animationDelay: '420ms' } as CSSProperties}
        />
        <path
          d="M96 29 C104 14, 122 12, 134 20 C122 30, 108 32, 96 29 Z"
          stroke="currentColor"
          strokeWidth="0.9"
          fill="currentColor"
          fillOpacity="0.06"
          className={strokeClass}
          style={{ '--stroke-len': '95', animationDelay: '480ms' } as CSSProperties}
        />
        <path
          d="M114 26 C126 36, 138 40, 152 38 C142 26, 128 22, 114 26 Z"
          stroke="currentColor"
          strokeWidth="0.85"
          fill="currentColor"
          fillOpacity="0.05"
          className={strokeClass}
          style={{ '--stroke-len': '95', animationDelay: '520ms' } as CSSProperties}
        />

        {/* Subtle five-petal jasmine blossom at elbow */}
        <g transform="translate(36 86)" opacity="0.88">
          <circle cx="0" cy="-7.5" r="4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
          <circle cx="7" cy="-2.2" r="4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
          <circle cx="4.3" cy="6.2" r="4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
          <circle cx="-4.3" cy="6.2" r="4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
          <circle cx="-7" cy="-2.2" r="4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
          <circle cx="0" cy="0" r="2.2" fill="currentColor" fillOpacity="0.7" />
        </g>

        {/* Tiny blossom buds */}
        <circle cx="88" cy="92" r="2.4" stroke="currentColor" strokeWidth="0.9" fill="#FAF8F3" />
        <circle cx="168" cy="12" r="2.2" fill="currentColor" fillOpacity="0.65" />
        <circle cx="11.5" cy="165" r="2.2" fill="currentColor" fillOpacity="0.65" />
      </svg>
    </div>
  );
}

/**
 * Symmetrical scrolled hairline divider inspired by the pinned invitation PDF.
 */
export function OrnamentalDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex w-full max-w-[260px] items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 280 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-full text-[#9B8052]"
      >
        <path
          d="M8 14 H108"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.65"
        />
        <path
          d="M172 14 H272"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.65"
        />
        {/* Delicate center scroll motif */}
        <path
          d="M108 14 C118 14, 122 6, 130 9 C134 10.5, 136 14, 140 14 C144 14, 146 10.5, 150 9 C158 6, 162 14, 172 14"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M108 14 C118 14, 122 22, 130 19 C134 17.5, 136 14, 140 14 C144 14, 146 17.5, 150 19 C158 22, 162 14, 172 14"
          stroke="currentColor"
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        {/* Center four-point diamond */}
        <path
          d="M140 8 L143.2 14 L140 20 L136.8 14 Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
        <circle cx="96" cy="14" r="1.4" fill="currentColor" opacity="0.7" />
        <circle cx="184" cy="14" r="1.4" fill="currentColor" opacity="0.7" />
      </svg>
    </div>
  );
}

/**
 * Small four-point star/diamond ornament placed on vertical triptych dividers
 * (echoes the PDF's exact separator diamonds).
 */
export function DiamondStar({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-4 w-4 text-[#856838] ${className}`}
    >
      <path
        d="M10 1 L12.6 7.4 L19 10 L12.6 12.6 L10 19 L7.4 12.6 L1 10 L7.4 7.4 Z"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <circle cx="10" cy="10" r="1.6" fill="#FAF8F3" />
    </svg>
  );
}

/**
 * Quiet floral bouquet sprig for the footer closing.
 */
export function BotanicalSprigHorizontal({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`mx-auto h-10 w-52 text-[#A68959] ${className}`}
    >
      <path
        d="M18 26 C54 18, 86 24, 110 22 C134 24, 166 18, 202 26"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Left leaves */}
      <path
        d="M64 21 C54 11, 44 10, 36 14 C46 21, 56 23, 64 21 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M84 22 C76 32, 66 34, 58 30 C66 23, 76 21, 84 22 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.06"
      />
      {/* Right leaves (mirrored) */}
      <path
        d="M156 21 C166 11, 176 10, 184 14 C174 21, 164 23, 156 21 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.06"
      />
      <path
        d="M136 22 C144 32, 154 34, 162 30 C154 23, 144 21, 136 22 Z"
        stroke="currentColor"
        strokeWidth="0.85"
        fill="currentColor"
        fillOpacity="0.06"
      />
      {/* Center blossom */}
      <g transform="translate(110 21)">
        <circle cx="0" cy="-6" r="3.4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
        <circle cx="5.7" cy="-1.8" r="3.4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
        <circle cx="3.5" cy="4.9" r="3.4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
        <circle cx="-3.5" cy="4.9" r="3.4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
        <circle cx="-5.7" cy="-1.8" r="3.4" stroke="currentColor" strokeWidth="0.85" fill="#FAF8F3" />
        <circle cx="0" cy="0" r="1.8" fill="currentColor" />
      </g>
    </svg>
  );
}
