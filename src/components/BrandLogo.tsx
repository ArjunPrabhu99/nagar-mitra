import React from 'react';

export function BrandLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3C11.3726 3 6 8.37258 6 15C6 23.25 18 33 18 33C18 33 30 23.25 30 15C30 8.37258 24.6274 3 18 3Z"
        fill="#146B45"
      />
      <rect x="12.5" y="12" width="4.5" height="9" rx="0.75" fill="#FFFFFF" />
      <rect x="19" y="9.5" width="4.5" height="11.5" rx="0.75" fill="#20A66B" />
      <rect x="13.75" y="14" width="2" height="1.75" fill="#146B45" />
      <rect x="13.75" y="17" width="2" height="1.75" fill="#146B45" />
      <rect x="20.25" y="11.5" width="2" height="1.75" fill="#FFFFFF" />
      <rect x="20.25" y="14.5" width="2" height="1.75" fill="#FFFFFF" />
      <rect x="20.25" y="17.5" width="2" height="1.75" fill="#FFFFFF" />
    </svg>
  );
}
