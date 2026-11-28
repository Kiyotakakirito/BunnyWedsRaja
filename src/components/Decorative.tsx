import React from 'react';

interface OrnamentProps {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

export const MandalaSvg: React.FC<OrnamentProps> = ({ className = '', size = 200, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
    <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" />
    <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 3" />
    <circle cx="100" cy="100" r="8" fill="currentColor" fillOpacity="0.3" />
    {Array.from({ length: 16 }).map((_, i) => {
      const angle = (i * 360) / 16;
      const rad = (angle * Math.PI) / 180;
      const x1 = 100 + 12 * Math.cos(rad);
      const y1 = 100 + 12 * Math.sin(rad);
      const x2 = 100 + 78 * Math.cos(rad);
      const y2 = 100 + 78 * Math.sin(rad);
      return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.4" />;
    })}
    {Array.from({ length: 8 }).map((_, i) => {
      const angle = (i * 360) / 8;
      const rad = (angle * Math.PI) / 180;
      const cx = 100 + 50 * Math.cos(rad);
      const cy = 100 + 50 * Math.sin(rad);
      return <ellipse key={i} cx={cx} cy={cy} rx="8" ry="14" stroke="currentColor" strokeWidth="0.5" transform={`rotate(${angle + 90} ${cx} ${cy})`} />;
    })}
    {Array.from({ length: 8 }).map((_, i) => {
      const angle = (i * 360) / 8 + 22.5;
      const rad = (angle * Math.PI) / 180;
      const cx = 100 + 70 * Math.cos(rad);
      const cy = 100 + 70 * Math.sin(rad);
      return <circle key={i} cx={cx} cy={cy} r="3" fill="currentColor" fillOpacity="0.4" />;
    })}
  </svg>
);

export const LotusSvg: React.FC<OrnamentProps> = ({ className = '', size = 60, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <ellipse cx="30" cy="38" rx="6" ry="12" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="0.5" />
    {[-24, -12, 12, 24].map((x, i) => (
      <ellipse key={i} cx={30 + x} cy="38" rx="5" ry="10" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="0.5" transform={`rotate(${x > 0 ? 15 : -15} ${30 + x} 38)`} />
    ))}
    <line x1="30" y1="50" x2="30" y2="54" stroke="currentColor" strokeWidth="0.5" />
    <ellipse cx="22" cy="54" rx="8" ry="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.4" />
    <ellipse cx="38" cy="54" rx="8" ry="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.4" />
  </svg>
);

export const GoldDivider: React.FC<{ text?: string; className?: string }> = ({ text = '◆', className = '' }) => (
  <div className={`gold-divider my-4 ${className}`}>
    <span className="text-xs" style={{ color: 'var(--gold)', opacity: 0.8 }}>{text}</span>
  </div>
);

export const FloralhBorder: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => (
  <svg
    viewBox="0 0 400 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ width: '100%', height: 'auto', ...style }}
  >
    <path d="M0 10 Q25 2 50 10 Q75 18 100 10 Q125 2 150 10 Q175 18 200 10 Q225 2 250 10 Q275 18 300 10 Q325 2 350 10 Q375 18 400 10" stroke="currentColor" strokeWidth="0.8" fill="none" />
    {[50, 100, 150, 200, 250, 300, 350].map((x, i) => (
      <circle key={i} cx={x} cy="10" r="2.5" fill="currentColor" fillOpacity="0.5" />
    ))}
  </svg>
);

export const ArchFrameSvg: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className = '', style }) => (
  <svg
    viewBox="0 0 300 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', ...style }}
  >
    <path
      d="M 10 400 L 10 150 Q 10 10 150 10 Q 290 10 290 150 L 290 400 Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
      strokeDasharray="none"
    />
    <path
      d="M 20 400 L 20 155 Q 20 25 150 25 Q 280 25 280 155 L 280 400 Z"
      stroke="currentColor"
      strokeWidth="0.5"
      fill="none"
      opacity="0.4"
    />
    {/* Corner ornaments */}
    <circle cx="10" cy="400" r="4" fill="currentColor" fillOpacity="0.5" />
    <circle cx="290" cy="400" r="4" fill="currentColor" fillOpacity="0.5" />
    <circle cx="150" cy="10" r="5" fill="currentColor" fillOpacity="0.6" />
  </svg>
);

export const WaxSealSvg: React.FC<{
  initials: string;
  size?: number;
  onClick?: () => void;
  className?: string;
}> = ({ initials, size = 100, onClick, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    onClick={onClick}
    className={`wax-seal ${className}`}
    role="button"
    aria-label="Click to open invitation"
    tabIndex={0}
    onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    style={{ cursor: 'pointer' }}
  >
    {/* Outer wax shape - irregular circle */}
    <path
      d="M50 3 C55 2 60 4 64 7 C68 10 72 9 75 12 C79 15 80 20 82 24 C84 28 88 30 89 35 C90 40 88 44 88 49 C88 54 90 58 89 63 C88 68 84 71 82 75 C80 79 81 84 78 87 C75 90 70 91 66 93 C62 95 59 98 54 98 C49 98 46 96 41 95 C36 94 32 96 28 94 C24 92 22 88 19 85 C16 82 12 81 10 77 C8 73 9 68 8 63 C7 58 5 54 5 49 C5 44 7 40 7 35 C7 30 5 26 7 22 C9 18 13 16 16 13 C19 10 20 6 24 4 C28 2 32 3 37 2 C42 1 45 4 50 3Z"
      fill="#794050"
    />
    {/* Highlight/texture */}
    <ellipse cx="35" cy="30" rx="12" ry="8" fill="rgba(255,255,255,0.1)" transform="rotate(-20 35 30)" />
    {/* Inner embossed circle */}
    <circle cx="50" cy="50" r="32" stroke="rgba(215,191,153,0.3)" strokeWidth="1" fill="none" />
    <circle cx="50" cy="50" r="28" stroke="rgba(215,191,153,0.2)" strokeWidth="0.5" fill="none" />
    {/* Heart */}
    <path d="M50 60 C50 60 35 50 35 40 C35 34 40 30 45 32 C47.5 33 50 36 50 36 C50 36 52.5 33 55 32 C60 30 65 34 65 40 C65 50 50 60 50 60Z" fill="rgba(250,246,238,0.6)" />
    {/* Initials */}
    <text x="50" y="45" textAnchor="middle" fontFamily="Georgia, serif" fontSize="10" fill="rgba(250,246,238,0.9)" fontWeight="bold" letterSpacing="1">
      {initials}
    </text>
    {/* Radiating lines */}
    {Array.from({ length: 24 }).map((_, i) => {
      const angle = (i * 360) / 24;
      const rad = (angle * Math.PI) / 180;
      const r1 = 33, r2 = 37;
      return (
        <line
          key={i}
          x1={50 + r1 * Math.cos(rad)}
          y1={50 + r1 * Math.sin(rad)}
          x2={50 + r2 * Math.cos(rad)}
          y2={50 + r2 * Math.sin(rad)}
          stroke="rgba(215,191,153,0.25)"
          strokeWidth="0.6"
        />
      );
    })}
  </svg>
);
