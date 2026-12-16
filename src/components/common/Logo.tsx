/**
 * HOW TO REPLACE THIS LOGO LATER IN VS CODE:
 * 1. Drop your brand logo PNG at: /public/logo.png
 *    (Vite serves files in /public at the root URL "/logo.png").
 * 2. Use the same supplied logo on every page surface.
 * 3. If /public/logo.png is not present yet, the header/drawer renders the clean
 *    short wordmark "Aruvixa" with a Cloud icon fallback, and the footer renders
 *    the full "ARUVIXA TECH SOLUTIONS" wordmark so the UI never looks broken.
 */

import { useState } from 'react';
import { Cloud } from 'lucide-react';
import { COMPANY } from '../../config/company';

interface LogoProps {
  variant?: 'header' | 'footer' | 'drawer';
  className?: string;
}

export function Logo({ variant = 'header', className = '' }: LogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!imageFailed) {
    return (
      <span className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap ${className}`}>
        <img
          src="/logo.png"
          alt=""
          aria-hidden="true"
          onError={() => setImageFailed(true)}
          className={`${
            variant === 'footer' ? 'h-14 w-14' : 'h-11 w-11'
          } shrink-0 rounded-lg object-contain`}
          loading="eager"
          decoding="async"
        />
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-bold tracking-tight text-[#0A1F44] sm:text-base dark:text-[#F8FAFC]">
            {COMPANY.shortName}
          </span>
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#64748B] dark:text-[#94A3B8]">
            Tech Solutions
          </span>
        </span>
      </span>
    );
  }

  const isCompactHeader = variant === 'header' || variant === 'drawer';

  return (
    <span
      className={`inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap select-none ${className}`}
    >
      <span
        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg shrink-0 ${
          variant === 'footer'
            ? 'bg-[#3B82F6]/15 text-[#3B82F6] border border-[#3B82F6]/25'
            : 'bg-[#1664F5] text-white shadow-sm shadow-[#3B82F6]/25'
        }`}
        aria-hidden="true"
      >
        <Cloud className="w-4 h-4" strokeWidth={2.2} />
      </span>
      {isCompactHeader ? (
        <span className="text-lg font-bold tracking-tight leading-none text-[#0A1F44] dark:text-[#F8FAFC]">
          {COMPANY.shortName}
        </span>
      ) : (
        <span className="text-sm sm:text-base font-bold tracking-tight leading-none text-[#0A1F44] dark:text-[#F8FAFC]">
          ARUVIXA TECH SOLUTIONS
        </span>
      )}
    </span>
  );
}
