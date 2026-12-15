type BrandLogoProps = {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
};

export default function BrandLogo({ compact = false, inverse = false, className = '' }: BrandLogoProps) {
  const textColor = inverse ? '#ffffff' : '#33337c';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`} aria-label="대산유통">
      <svg aria-hidden viewBox="0 0 190 74" className="h-8 w-[76px] shrink-0" role="img">
        <defs>
          <linearGradient id={inverse ? "gold-sidebar" : "gold-header"} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a96f16" />
            <stop offset="0.48" stopColor="#f2c94c" />
            <stop offset="1" stopColor="#b67a1f" />
          </linearGradient>
        </defs>
        <path
          d="M7 65 51 9 95 65 139 9 183 65M29 37 51 65 95 9 139 65 161 37"
          fill="none"
          stroke={inverse ? "url(#gold-sidebar) #f2c94c" : "url(#gold-header) #b67a1f"}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="8"
        />
      </svg>
      {!compact && (
        <span className="leading-tight">
          <strong className="block text-[17px] font-extrabold tracking-[-0.02em]" style={{ color: textColor }}>대산유통</strong>
          <span className={`block text-[10px] font-medium tracking-[0.12em] ${inverse ? 'text-white/55' : 'text-[#72758c]'}`}>DAESAN DISTRIBUTION</span>
        </span>
      )}
    </span>
  );
}
