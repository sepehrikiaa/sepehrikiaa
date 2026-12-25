import React, { useState } from 'react';
import { APP_ICON_URL } from '../data/servers';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 34, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-xl bg-[#090D14] border border-emerald-500/30 flex items-center justify-center shrink-0 ${className}`}
      >
        <svg viewBox="0 0 64 64" className="w-4/5 h-4/5" fill="none" aria-hidden="true">
          <path
            d="M32 9L52 17V31.5C52 43.2 43.3 52.8 32 56C20.7 52.8 12 43.2 12 31.5V17L32 9Z"
            stroke="#10B981"
            strokeWidth="3"
            fill="#0F172A"
          />
          <path d="M18 23L32 39L46 23L41 28L32 34L23 28L18 23Z" fill="#10B981" />
          <path d="M22 31L32 45L42 31" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={APP_ICON_URL}
      alt="Sepehrikia VPN"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      style={{ width: size, height: size }}
      className={`rounded-xl object-cover shrink-0 border border-slate-200/20 dark:border-slate-700/60 ${className}`}
    />
  );
};
