import React from 'react';

interface SectionDividerProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ variant = 'light', className = '' }) => (
  <div
    className={`py-3 flex justify-center ${className}`}
    style={{ color: variant === 'dark' ? 'rgba(215,191,153,0.58)' : 'rgba(169,135,89,0.42)' }}
    aria-hidden
  >
    <div className="flex items-center gap-3 w-20">
      <span className="h-px flex-1" style={{ background: 'currentColor' }} />
      <span className="divider-flower" style={{ fontSize: '0.62rem' }}>❀</span>
      <span className="h-px flex-1" style={{ background: 'currentColor' }} />
    </div>
  </div>
);
