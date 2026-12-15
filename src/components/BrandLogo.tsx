type BrandLogoProps = {
  compact?: boolean;
  inverse?: boolean;
  className?: string;
};

export default function BrandLogo({ compact = false, inverse = false, className = '' }: BrandLogoProps) {
  const textColor = inverse ? '#ffffff' : '#33337c';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`} aria-label="대산유통">
      <svg aria-hidden viewBox="0 0 190 74" className="h-10 w-auto shrink-0" role="img">
        <defs>
          <linearGradient id="daesan-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#a96f16" />
            <stop offset="0.48" stopColor="#f2c94c" />
            <stop offset="1" stopColor="#b67a1f" />
          </linearGradient>
        </defs>
        <path
          d="M8 37 36 9l28 28-28 28L8 37Zm56 0L92 9l28 28-28 28-28-28Zm56 0 28-28 34 34"
          fill="none"
          stroke="url(#daesan-gold)"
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
