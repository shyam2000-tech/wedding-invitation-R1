import { useState } from 'react';

interface SectionFloralProps {
  compact?: boolean;
  className?: string;
}

/**
 * Hanging sage-olive eucalyptus vines, ivory jasmine, and champagne-blush roses
 * matching the home section artwork, smoothly feathered into the sunlit ivory canvas.
 */
export function SectionFloralTop({ compact = false, className = '' }: SectionFloralProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden select-none [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_62%,transparent_100%)] ${className}`}
    >
      <img
        src="/assets/invitation/floral-top.jpg"
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full object-cover object-top mix-blend-multiply opacity-95 ${
          compact
            ? 'h-20 sm:h-24 md:h-28'
            : 'h-32 sm:h-44 md:h-52 lg:h-56'
        }`}
      />
    </div>
  );
}

/**
 * Lush blooming champagne-blush garden roses, crisp white daisies, and baby's breath
 * growing upward from the bottom edges, seamlessly blended onto the sunlit ivory ground.
 */
export function SectionFloralBottom({ compact = false, className = '' }: SectionFloralProps) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden select-none [mask-image:linear-gradient(to_top,transparent_0%,black_14%,black_62%,transparent_100%)] ${className}`}
    >
      <img
        src="/assets/invitation/floral-bottom.jpg"
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full object-cover object-bottom mix-blend-multiply opacity-95 ${
          compact
            ? 'h-20 sm:h-24 md:h-28'
            : 'h-36 sm:h-48 md:h-56 lg:h-60'
        }`}
      />
    </div>
  );
}

interface ArchSectionBackdropProps {
  tone?: 'light' | 'warm';
}

/**
 * Seamless warm sunlit cream background matching the floral border base tone
 * (#FAF3E3) with a soft diagonal morning sunlight sheen and zero hard box edges.
 */
export function ArchSectionBackdrop({ tone = 'light' }: ArchSectionBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className={`absolute inset-0 ${
          tone === 'warm'
            ? 'bg-gradient-to-b from-[#FAF3E3] via-[#F7EFE0] to-[#FAF3E3]'
            : 'bg-gradient-to-b from-[#FAF3E3] via-[#FCF7EC] to-[#FAF3E3]'
        }`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_64%_at_50%_48%,rgba(255,253,248,0.65)_0%,rgba(250,243,227,0)_76%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(122deg,rgba(255,253,247,0.42)_0%,rgba(252,239,214,0.14)_28%,rgba(255,253,247,0)_52%)]" />
    </div>
  );
}
