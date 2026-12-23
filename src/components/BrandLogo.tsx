import React from 'react';

export interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'drawer' | 'card';
  className?: string;
}

export default function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  return (
    <span className={`brand-plaque brand-plaque--${variant} ${className}`.trim()}>
      <img
        src="/assets/brand/logo-full.png"
        alt="AT — April Kristine Nona Tsosie Artworks"
        width={1364}
        height={680}
        className="brand-plaque__img"
      />
    </span>
  );
}
