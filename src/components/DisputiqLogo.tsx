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
  theme = 'light', size = 'md', withLink = false, className = ''
}: DisputiqLogoProps) {
  const textSize = { sm: 'text-base', md: 'text-lg sm:text-xl', lg: 'text-xl sm:text-2xl', xl: 'text-2xl sm:text-3xl' }[size];
  const isDark = theme === 'dark' || theme === 'white';
  const content = (
    <span className={`inline-flex items-center gap-2 select-none leading-none ${className}`}>
      <span className={`font-extrabold tracking-tight ${textSize} ${isDark ? 'text-white' : 'text-dark-900'}`}>Disputiq</span>
    </span>
  );
  if (withLink) return <Link href="/" className="inline-flex items-center" aria-label="Disputiq Home">{content}</Link>;
  return content;
}
