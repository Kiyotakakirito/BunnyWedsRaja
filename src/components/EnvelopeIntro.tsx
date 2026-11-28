import React, { useCallback, useRef, useState } from 'react';
import gsap from 'gsap';
import { weddingConfig } from '../config/wedding';

interface EnvelopeIntroProps {
  onOpen: () => void;
  onStartMusic: () => void;
}

export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ onOpen, onStartMusic }) => {
  const [opening, setOpening] = useState(false);
  const sceneRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const letterRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback(() => {
    if (opening) return;
    setOpening(true);
    // Start in the seal's click gesture so the browser permits background audio.
    onStartMusic();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onOpen();
      return;
    }

    const headingBottom = sceneRef.current
      ?.querySelector('.envelope-intro-heading')
      ?.getBoundingClientRect().bottom ?? 0;
    const letterBounds = letterRef.current?.getBoundingClientRect();
    const clearSpaceAboveLetter = letterBounds
      ? Math.max(0, letterBounds.top - headingBottom - 18)
      : 0;
    const letterRise = letterBounds
      ? Math.min(letterBounds.height * 0.68, clearSpaceAboveLetter)
      : 0;

    gsap.timeline({ onComplete: onOpen })
      .to(headingRef.current, {
        opacity: 0,
        y: -14,
        duration: 0.34,
        ease: 'power2.in',
      }, 0)
      .to(sealRef.current, {
        scale: 0.72,
        rotate: -12,
        opacity: 0,
        duration: 0.28,
        ease: 'power2.in',
      }, 0.08)
      .to(flapRef.current, {
        rotateX: 180,
        duration: 0.78,
        ease: 'power2.inOut',
        transformOrigin: '50% 0%',
      }, '-=0.05')
      .to(letterRef.current, {
        y: -letterRise,
        rotate: -1.2,
        duration: 1.05,
        ease: 'power3.out',
      }, '-=0.24')
      .to(sceneRef.current, {
        opacity: 0,
        scale: 1.025,
        duration: 0.62,
        ease: 'power2.inOut',
      }, '+=0.3');
  }, [onOpen, onStartMusic, opening]);

  return (
    <section
      ref={sceneRef}
      className={`envelope-intro fixed inset-0 z-50${opening ? ' is-opening' : ''}`}
      aria-label="Wedding invitation envelope"
    >
      <div className="envelope-frame" aria-hidden="true" />
      <div className="envelope-magic" aria-hidden="true">
        <span>✧</span><span>✦</span><span>❀</span><span>✧</span><span>✾</span>
        <span>✦</span><span>✧</span><span>❀</span><span>✦</span><span>✧</span>
      </div>

      <header ref={headingRef} className="envelope-intro-heading">
        <h1>Tirumella&apos;s Wedding Invitation</h1>
        <p>With love, we invite you to join us</p>
      </header>

      <div className="envelope-stage">
        <div className="envelope-halo" aria-hidden="true" />
        <div className="envelope-shell">
          <div className="envelope-back" aria-hidden="true" />

          <div ref={letterRef} className="envelope-letter" aria-hidden="true">
            <span className="letter-overline">Together with their families</span>
            <h2>
              {weddingConfig.bride.firstName}
              <span className="letter-ampersand">&amp;</span>
              {weddingConfig.groom.firstName}
            </h2>
            <span className="letter-date">{weddingConfig.weddingDateDisplay}</span>
            <span className="letter-flourish">✦ &nbsp; ❧ &nbsp; ✦</span>
          </div>

          <div className="envelope-fold envelope-fold-left" aria-hidden="true" />
          <div className="envelope-fold envelope-fold-right" aria-hidden="true" />

          <div ref={flapRef} className="envelope-flap" aria-hidden="true" />
          <div className="envelope-front" aria-hidden="true" />

          <button
            ref={sealRef}
            type="button"
            className="envelope-seal-button"
            onClick={handleOpen}
            disabled={opening}
            aria-label={`Break the B and R wax seal, open the invitation, and start the wedding music`}
          >
            <svg className="envelope-seal-art" viewBox="0 0 170 170" role="presentation">
              <defs>
                <radialGradient id="wax-fill" cx="35%" cy="28%" r="78%">
                  <stop offset="0" stopColor="#A9654F" />
                  <stop offset="0.5" stopColor="#8B4754" />
                  <stop offset="1" stopColor="#321F28" />
                </radialGradient>
                <linearGradient id="wax-edge" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#EEE3D5" />
                  <stop offset="0.48" stopColor="#8B4754" />
                  <stop offset="1" stopColor="#321F28" />
                </linearGradient>
              </defs>
              <path
                d="M85 5 C94 3 101 8 106 14 C113 12 120 17 122 24 C130 25 135 31 135 39 C143 43 146 50 143 58 C150 64 151 72 146 79 C151 87 149 95 142 101 C145 109 141 117 133 121 C133 129 127 135 119 136 C115 144 107 147 99 143 C92 149 83 149 77 143 C69 148 61 145 57 138 C49 140 42 136 39 128 C31 126 27 119 29 111 C21 106 20 98 25 91 C19 84 20 75 26 69 C22 61 25 53 33 49 C32 41 37 34 45 33 C48 25 55 21 63 23 C68 15 76 12 83 15 Z"
                fill="url(#wax-fill)"
                stroke="url(#wax-edge)"
                strokeWidth="5"
              />
              <circle cx="85" cy="84" r="54" fill="none" stroke="#D7BF99" strokeOpacity=".68" strokeWidth="2" />
              <circle cx="85" cy="84" r="48" fill="none" stroke="#EEE3D5" strokeOpacity=".46" strokeWidth="1" strokeDasharray="1 3" />
              <path d="M62 42 C72 33 98 33 108 42" fill="none" stroke="#EEE3D5" strokeOpacity=".62" strokeWidth="2" strokeLinecap="round" />
              <path d="M60 126 C72 137 99 137 110 126" fill="none" stroke="#EEE3D5" strokeOpacity=".54" strokeWidth="2" strokeLinecap="round" />
              <text x="85" y="96" textAnchor="middle" fill="#FAF6EE" fontFamily="Georgia, serif" fontSize="20" fontStyle="italic" letterSpacing=".5">
                {weddingConfig.bride.firstName[0]}
                <tspan fill="#D7BF99" fontSize="18" fontStyle="normal"> 💖 </tspan>
                {weddingConfig.groom.firstName[0]}
              </text>
            </svg>
          </button>
        </div>
      </div>

      <footer className="envelope-intro-footer">
        <p className="envelope-open-prompt"><span aria-hidden="true">✦</span> Tap the seal to open <span aria-hidden="true">✦</span></p>
        <button
          type="button"
          className="envelope-skip"
          onClick={onOpen}
          disabled={opening}
        >
          Skip intro
        </button>
      </footer>
    </section>
  );
};
