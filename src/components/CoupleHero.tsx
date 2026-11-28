import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/wedding';
import { FloralhBorder, MandalaSvg } from './Decorative';
import { MagicalAccents } from './MagicalAccents';
import { publicAsset } from '../utils/publicAsset';

gsap.registerPlugin(ScrollTrigger);

export const CoupleHero: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      // Parallax background
      gsap.to('.couple-bg-parallax', {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Image reveal
      gsap.fromTo('.couple-arch-image',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.4, ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 75%',
          },
        }
      );

      // Names stagger
      gsap.fromTo('.couple-name',
        { y: 18 },
        {
          y: 0,
          duration: 1, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
          },
        }
      );

      // Ornaments
      gsap.fromTo('.couple-ornament',
        { scale: 0.92 },
        {
          scale: 1,
          duration: 1.2, stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="couple"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center py-16 md:py-20 px-4 overflow-hidden couple-hero-section"
      aria-label="Couple introduction"
    >
      <MagicalAccents />
      {/* Background decorative */}
      <div className="couple-bg-parallax absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden" style={{ opacity: 0.085 }}>
        <MandalaSvg size={900} className="ornament" style={{ color: 'var(--gold)' } as React.CSSProperties} />
      </div>

      {/* Fine grain texture */}
      <div className="absolute inset-0 paper-texture pointer-events-none opacity-40" />

      <div className="couple-intro-panel relative z-10 max-w-5xl w-full mx-auto">
        <div className="couple-intro-header text-center">
          <p className="section-label">With the blessings of {weddingConfig.deity}</p>
          <FloralhBorder className="couple-floral-border mx-auto" style={{ color: 'var(--palette-mauve)' }} />
        </div>
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* IMAGE SIDE */}
          <div ref={imageRef} className="relative flex flex-col items-center">
            {/* A double-matted portrait frame gives the photo a more formal, printed-card feel. */}
            <div className="couple-photo-frame relative">
              <div className="couple-photo-backing absolute inset-0" aria-hidden="true" />
              <div className="couple-photo-window relative w-full h-full overflow-hidden">
                <div className="absolute inset-0 z-20 pointer-events-none couple-photo-inner-border" />
                <img
                  src={publicAsset('couple-03.jpg')}
                  alt={`${weddingConfig.bride.firstName} and ${weddingConfig.groom.firstName}`}
                  className="couple-arch-image w-full h-full object-cover object-top"
                  loading="eager"
                />
                <div className="absolute inset-0 z-10 pointer-events-none couple-photo-shade" />
              </div>
            </div>

            {/* Keep the date below the portrait in normal flow, with its own breathing room. */}
            <div className="couple-date-caption mt-7 px-5 py-3 text-center">
              <span className="couple-date-flourish" aria-hidden="true">✦</span>
              <p className="section-label" style={{ color: 'var(--gold)', fontSize: '0.6rem' }}>
                {weddingConfig.weddingDateDisplay}
              </p>
              <span className="couple-date-flourish" aria-hidden="true">✦</span>
            </div>
          </div>

          {/* TEXT SIDE */}
          <div className="couple-intro-copy text-center space-y-5 mt-8 md:mt-0 max-w-md mx-auto">
            {/* Section label */}
            <p className="couple-name section-label">Two hearts · One story</p>

            {/* Bride name */}
            <div>
              <h1
                className="couple-name font-serif font-light leading-none"
                style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', color: 'var(--text-main)' }}
              >
                {weddingConfig.bride.firstName}
              </h1>
            </div>

            {/* Heart separator */}
            <div className="couple-name flex items-center gap-4 justify-center">
              <div className="h-px flex-1 max-w-16" style={{ background: 'var(--gold)', opacity: 0.4 }} />
              <span className="font-script text-3xl" style={{ color: 'var(--gold)', lineHeight: 1 }}>♡</span>
              <div className="h-px flex-1 max-w-16" style={{ background: 'var(--gold)', opacity: 0.4 }} />
            </div>

            {/* Groom name */}
            <div>
              <h1
                className="couple-name font-serif font-light leading-none"
                style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', color: 'var(--text-main)' }}
              >
                {weddingConfig.groom.firstName}
              </h1>
            </div>

            {/* Are getting married */}
            <p
              className="couple-name section-label mt-2"
              style={{ color: 'var(--terracotta)', letterSpacing: '0.3em' }}
            >
              Are Getting Married
            </p>

            {/* The ceremony and dinner details come from the printed invitation. */}
            <div className="couple-details-card text-left">
              <div className="couple-main-ceremony text-center">
                <p className="couple-detail-label">Sumuhurtham</p>
                <p className="couple-ceremony-time">{weddingConfig.muhurthamTime}</p>
                <p className="couple-detail-note">{weddingConfig.muhurthamNote}</p>
              </div>

              <FloralhBorder className="couple-details-flourish mx-auto" style={{ color: 'var(--palette-mauve)' }} />

              <div className="couple-detail-row">
                <span className="couple-detail-mark" aria-hidden="true">✦</span>
                <div>
                  <p className="couple-detail-label">Dinner</p>
                  <p className="couple-detail-value">{weddingConfig.dinnerDateDisplay} · {weddingConfig.dinnerTime}</p>
                  <p className="couple-detail-note">At the marriage venue</p>
                </div>
              </div>

              <div className="couple-detail-row couple-venue-row">
                <span className="couple-detail-mark" aria-hidden="true">✦</span>
                <div>
                  <p className="couple-detail-label">Venue</p>
                  <p className="couple-detail-value">{weddingConfig.venue.name}</p>
                  <p className="couple-detail-note">{weddingConfig.venue.address} · {weddingConfig.venue.area}, {weddingConfig.venue.city}</p>
                </div>
              </div>
            </div>

            {/* Decorative side ornament */}
            <div className="couple-ornament flex justify-center mt-4">
              <div className="w-16 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
