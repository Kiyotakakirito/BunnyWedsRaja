import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { MagicalAccents } from './MagicalAccents';

gsap.registerPlugin(ScrollTrigger);

const { photos } = weddingConfig;

interface LightboxProps {
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ currentIndex, onClose, onPrev, onNext }) => {
  const photo = photos[currentIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="lightbox-overlay fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: 'rgba(50,31,40,0.94)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
    >
      <button
        className="absolute top-4 right-4 p-2 rounded-full text-white opacity-70 hover:opacity-100 transition-opacity z-10"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <X size={28} />
      </button>

      <button
        className="absolute left-4 p-2 rounded-full text-white opacity-70 hover:opacity-100 transition-opacity z-10"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous photo"
      >
        <ChevronLeft size={36} />
      </button>

      <div
        className="max-w-3xl max-h-[85vh] mx-16 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-w-full max-h-[80vh] object-contain mx-auto"
          style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
        />
        {photo.caption && (
          <p className="text-center mt-3 font-serif italic text-sm" style={{ color: 'rgba(250,246,238,0.8)' }}>
            {photo.caption}
          </p>
        )}
        <p className="text-center mt-1 font-sans text-xs" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em' }}>
          {currentIndex + 1} / {photos.length}
        </p>
      </div>

      <button
        className="absolute right-4 p-2 rounded-full text-white opacity-70 hover:opacity-100 transition-opacity z-10"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next photo"
      >
        <ChevronRight size={36} />
      </button>
    </div>
  );
};

export const PhotoGallery: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scrollFrameRef = useRef<number | null>(null);

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevPhoto = useCallback(() => setLightboxIndex(i => i !== null ? (i - 1 + photos.length) % photos.length : 0), []);
  const nextPhoto = useCallback(() => setLightboxIndex(i => i !== null ? (i + 1) % photos.length : 0), []);
  const goToPhoto = useCallback((index: number) => {
    const nextIndex = (index + photos.length) % photos.length;
    const track = galleryRef.current;
    const slide = slideRefs.current[nextIndex];
    setActiveIndex(nextIndex);

    if (track && slide) {
      const trackRect = track.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const left = track.scrollLeft + slideRect.left - trackRect.left - (track.clientWidth - slide.clientWidth) / 2;
      track.scrollTo({ left, behavior: 'smooth' });
    }
  }, []);
  const updateActivePhoto = useCallback(() => {
    if (scrollFrameRef.current !== null) cancelAnimationFrame(scrollFrameRef.current);
    scrollFrameRef.current = requestAnimationFrame(() => {
      const track = galleryRef.current;
      if (!track) return;
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      slideRefs.current.forEach((slide, index) => {
        if (!slide) return;
        const rect = slide.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - trackCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    });
  }, []);

  useEffect(() => () => {
    if (scrollFrameRef.current !== null) cancelAnimationFrame(scrollFrameRef.current);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.gallery-title', { y: 22 }, {
        y: 0, duration: 1, stagger: 0.15,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
      gsap.fromTo('.gallery-slide', { y: 28, scale: 0.98 }, {
        y: 0, scale: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: galleryRef.current, start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-28 px-4 overflow-hidden"
      style={{ background: 'var(--bg-secondary)' }}
      aria-label="Wedding photo gallery"
    >
      <MagicalAccents />
      {/* Top pattern */}
      <div className="absolute top-0 left-0 right-0 z-[1] h-px" style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }} />

      <div className="relative z-[2] max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="gallery-title section-label mb-3" style={{ color: 'var(--gold)' }}>Our Gallery</p>
          <h2 className="gallery-title font-script" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: 'var(--text-main)' }}>
            Two hearts, one story
          </h2>
          <p className="gallery-title font-serif italic mt-3" style={{ color: 'var(--text-secondary)' }}>
            Moments that tell our love story
          </p>
        </div>

        {/* Native horizontal scrolling gives touch users a natural swipe gallery. */}
        <div
          ref={galleryRef}
          className="gallery-carousel-track"
          onScroll={updateActivePhoto}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goToPhoto(activeIndex - 1);
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              goToPhoto(activeIndex + 1);
            }
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Swipeable wedding photo gallery"
        >
          {photos.map((photo, i) => (
            <button
              key={i}
              ref={(node) => { slideRefs.current[i] = node; }}
              type="button"
              className="gallery-slide polaroid"
              style={{
                padding: '12px 12px 24px',
              }}
              onClick={() => openLightbox(i)}
              aria-label={`View photo: ${photo.alt}`}
            >
              <div className="overflow-hidden" style={{ aspectRatio: '3/4', background: 'var(--champagne)' }}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  loading="lazy"
                />
              </div>
              {photo.caption && (
                <p
                  className="font-script text-center mt-2 text-sm"
                  style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}
                >
                  {photo.caption}
                </p>
              )}
            </button>
          ))}
        </div>

        <div className="gallery-carousel-controls" aria-label="Gallery controls">
          <button
            type="button"
            className="gallery-arrow"
            onClick={() => goToPhoto(activeIndex - 1)}
            aria-label="Previous photo"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div className="gallery-pagination">
            <div className="gallery-dots" role="group" aria-label="Choose a photo">
              {photos.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  className={`gallery-dot${i === activeIndex ? ' is-active' : ''}`}
                  onClick={() => goToPhoto(i)}
                  aria-label={`Go to photo ${i + 1}: ${photo.alt}`}
                  aria-current={i === activeIndex ? 'true' : undefined}
                />
              ))}
            </div>
            <p className="gallery-count" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} <span>/</span> {String(photos.length).padStart(2, '0')}
            </p>
          </div>
          <button
            type="button"
            className="gallery-arrow"
            onClick={() => goToPhoto(activeIndex + 1)}
            aria-label="Next photo"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="gallery-swipe-hint">Swipe to explore · Tap a photo to enlarge</p>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevPhoto}
          onNext={nextPhoto}
        />
      )}
    </section>
  );
};
