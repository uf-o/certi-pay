import React from 'react';

interface CockadeProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  className?: string;
  showText?: boolean;
  textClassName?: string;
  variant?: 'royal' | 'white' | 'inverted';
}

export const OfficialCertificationBadge: React.FC<CockadeProps> = ({
  size = 'md',
  className = '',
  showText = false,
  textClassName = '',
  variant = 'royal'
}) => {
  const getDimension = () => {
    if (typeof size === 'number') return size;
    switch (size) {
      case 'xs': return 16;
      case 'sm': return 20;
      case 'md': return 28;
      case 'lg': return 40;
      case 'xl': return 56;
      default: return 28;
    }
  };

  const dim = getDimension();

  // Color schemes
  const bgFill = variant === 'white' ? '#FFFFFF' : '#2563EB';
  const checkStroke = variant === 'white' ? '#2563EB' : '#FFFFFF';
  const ringStroke = variant === 'white' ? '#E2E8F0' : '#1D4ED8';

  return (
    <div className={`inline-flex items-center space-x-2 ${className}`}>
      {/* Official 16-point notched royal blue cockade rosette with crisp white checkmark */}
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm select-none"
      >
        {/* 16-point serrated/scalloped notched seal of certification */}
        <path
          d="M24 2
             L28.5 6.2 L34.5 5.5 L36.8 11.2 L42.5 13.5 L42.1 19.6 L46.2 24
             L42.1 28.4 L42.5 34.5 L36.8 36.8 L34.5 42.5 L28.5 41.8 L24 46
             L19.5 41.8 L13.5 42.5 L11.2 36.8 L5.5 34.5 L5.9 28.4 L1.8 24
             L5.9 19.6 L5.5 13.5 L11.2 11.2 L13.5 5.5 L19.5 6.2 Z"
          fill={bgFill}
          stroke={ringStroke}
          strokeWidth="1.5"
          strokeLinejoin="miter"
        />

        {/* Inner concentric ring for security watermark look */}
        <circle
          cx="24"
          cy="24"
          r="16"
          fill="none"
          stroke={ringStroke}
          strokeWidth="1"
          strokeDasharray="2 2"
          opacity="0.8"
        />

        {/* Solid inner core */}
        <circle
          cx="24"
          cy="24"
          r="13.5"
          fill={bgFill}
        />

        {/* Official crisp white verification checkmark */}
        <path
          d="M16 24.5 L21.5 30 L32 18.5"
          stroke={checkStroke}
          strokeWidth="3.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      {showText && (
        <span className={`font-display font-black tracking-wider uppercase text-xs text-[#0F172A] ${textClassName}`}>
          CERTIFIED
        </span>
      )}
    </div>
  );
};

export const CertifiedRibbonBadge: React.FC<{ label?: string; className?: string }> = ({
  label = 'OFFICIAL CERTIFIED PROTOCOL',
  className = ''
}) => {
  return (
    <div className={`inline-flex items-center space-x-1.5 bg-[#2563EB]/10 border border-[#2563EB]/30 px-2 py-0.5 text-[10px] font-mono font-black text-[#2563EB] uppercase tracking-wider ${className}`}>
      <OfficialCertificationBadge size="xs" />
      <span>{label}</span>
    </div>
  );
};

export default OfficialCertificationBadge;
