import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { EnvelopeIntro } from './components/EnvelopeIntro';
import { InvitationLetter } from './components/InvitationLetter';
import { CoupleHero } from './components/CoupleHero';
import { WeddingCountdown } from './components/WeddingCountdown';
import { PhotoGallery } from './components/PhotoGallery';
import { EventTimeline } from './components/EventTimeline';
import { VenueSection } from './components/VenueSection';
import { ClosingSection } from './components/ClosingSection';
import { NavigationMenu } from './components/NavigationMenu';
import { useWeddingMusic } from './components/MusicController';
import { SectionDivider } from './components/SectionDivider';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const music = useWeddingMusic();

  // Check accessibility preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger via RAF
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const handleEnvelopeOpen = () => {
    setEnvelopeOpened(true);
    // Small delay to allow main content to mount
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      ScrollTrigger.refresh();
    }, 100);
  };

  // Animate main content entrance
  useEffect(() => {
    if (!envelopeOpened || !mainRef.current) return;
    gsap.fromTo(mainRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.2 }
    );
  }, [envelopeOpened]);

  return (
    <>
      {/* Envelope intro overlay */}
      {!envelopeOpened && (
        <EnvelopeIntro onOpen={handleEnvelopeOpen} onStartMusic={music.start} />
      )}

      {/* Main wedding invitation content */}
      <div
        ref={mainRef}
        style={{
          opacity: envelopeOpened ? 1 : 0,
          visibility: envelopeOpened ? 'visible' : 'hidden',
          position: envelopeOpened ? 'relative' : 'absolute',
          width: '100%',
        }}
        aria-hidden={!envelopeOpened}
      >
        {/* Section 02: Invitation Letter */}
        <InvitationLetter />

        <SectionDivider />

        {/* Section 03: Couple Hero */}
        <CoupleHero />

        <SectionDivider />

        {/* Section 04: Countdown */}
        <WeddingCountdown />

        <SectionDivider />

        {/* Section 05: Gallery */}
        <PhotoGallery />

        <SectionDivider />

        {/* Section 06: Event Timeline */}
        <EventTimeline />

        <SectionDivider />

        {/* Section 07: Venue */}
        <VenueSection />

        <SectionDivider />

        {/* Section 08: Closing */}
        <ClosingSection />
      </div>

      {/* Root-level controls stay above the scrollable page and its animations. */}
      {envelopeOpened && (
        <NavigationMenu
          musicPlaying={music.playing}
          musicMuted={music.muted}
          onToggleMusic={music.toggleMute}
        />
      )}
    </>
  );
}

export default App;
