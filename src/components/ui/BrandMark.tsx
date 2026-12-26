import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-10 h-7',
}) => {
  return (
    <img
      src="/assets/brand/logo-monogram-ma.png"
      alt=""
      aria-hidden="true"
      className={`${className} object-contain`}
      loading="eager"
      decoding="async"
    />
  );
};
