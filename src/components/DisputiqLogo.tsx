'use client';

import React from 'react';
import Link from 'next/link';

interface DisputiqLogoProps {
  variant?: 'full' | 'symbol' | 'stacked' | 'wordmark';
  theme?: 'light' | 'dark' | 'monochrome' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withLink?: boolean;
  className?: string;
  showTagline?: boolean;
}

export default function DisputiqLogo({
  variant = 'full',
  theme = 'light',
  size = 'md',
  withLink = false,
  className = '',
  showTagline = false
}: DisputiqLogoProps) {
  // Classic sizing scale for the square badge logo
  const sizeMap = {
    sm: {
      box: 'w-7 h-7 text-xs rounded-md',
      text: 'text-base',
      badge: 'text-[8px] px-1 py-0.2',
      gap: 'gap-2'
    },
    md: {
      box: 'w-8 h-8 text-sm rounded-lg',
      text: 'text-lg sm:text-xl',
      badge: 'text-[9px] px-1.5 py-0.2',
      gap: 'gap-2.5'
    },
    lg: {
      box: 'w-9 h-9 text-base rounded-lg',
      text: 'text-xl sm:text-2xl',
      badge: 'text-[10px] px-1.5 py-0.5',
      gap: 'gap-2.5'
    },
    xl: {
      box: 'w-11 h-11 text-lg rounded-xl',
      text: 'text-2xl sm:text-3xl',
      badge: 'text-xs px-2 py-0.5',
      gap: 'gap-3'
    }
  };

  const { box, text: textSize, badge: badgeSize, gap } = sizeMap[size] || sizeMap.md;

  const isDark = theme === 'dark' || theme === 'white';
  const textColor = isDark ? 'text-white' : 'text-dark-900';

  // The original, clean, iconic square badge
  const LogoBox = (
    <div
      className={`${box} ${
        isDark
          ? 'bg-white text-dark-900 border-2 border-white'
          : 'bg-dark-900 text-white border-2 border-dark-900'
      } flex items-center justify-center font-black tracking-tighter shadow-editorial-sm group-hover:-translate-y-0.5 transition-transform shrink-0 select-none`}
    >
      DQ
    </div>
  );

  // The clean Wordmark
  const Wordmark = (
    <div className="flex items-center gap-1.5 select-none leading-none">
      <span className={`font-black tracking-tight ${textSize} ${textColor}`}>
        Disputiq
      </span>
      <span
        className={`font-mono font-black uppercase tracking-widest rounded bg-electric-limeGlow text-dark-900 border border-dark-900 ${badgeSize}`}
      >
        INDIA
      </span>
    </div>
  );

  const content = (
    <div className={`inline-flex items-center ${gap} ${className}`}>
      {variant === 'symbol' && LogoBox}

      {variant === 'wordmark' && Wordmark}

      {variant === 'full' && (
        <>
          {LogoBox}
          {Wordmark}
        </>
      )}

      {variant === 'stacked' && (
        <div className="flex flex-col items-center text-center gap-1.5">
          {LogoBox}
          {Wordmark}
        </div>
      )}
    </div>
  );

  if (withLink) {
    return (
      <Link href="/" className="group inline-flex items-center" aria-label="Disputiq Home">
        {content}
      </Link>
    );
  }

  return content;
}
