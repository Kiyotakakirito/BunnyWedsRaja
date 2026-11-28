import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { MandalaSvg } from './Decorative';
import { MagicalAccents } from './MagicalAccents';

gsap.registerPlugin(ScrollTrigger);

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeLeft = (targetDate: Date): TimeLeft | null => {
  const diff = targetDate.getTime() - Date.now();
  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
};

const CountdownUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => {
  const previousValue = useRef(value);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (previousValue.current !== value && numberRef.current) {
      gsap.fromTo(numberRef.current,
        { y: -6, opacity: 0.45 },
        { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' },
      );
    }
    previousValue.current = value;
  }, [value]);

  return (
    <div className="countdown-cell" aria-label={`${value} ${label}`}>
      <span ref={numberRef} className="countdown-number" aria-hidden="true">
        {String(value).padStart(2, '0')}
      </span>
      <span className="countdown-label" aria-hidden="true">{label}</span>
    </div>
  );
};

export const WeddingCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => getTimeLeft(weddingConfig.weddingDate));
  const sectionRef = useRef<HTMLElement>(null);
  const mandalaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft(weddingConfig.weddingDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !mandalaRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(mandalaRef.current, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className="countdown-section relative overflow-hidden px-4 py-24 md:py-32"
      aria-label="Wedding countdown timer"
    >
      <MagicalAccents />
      <div ref={mandalaRef} className="countdown-ornament" aria-hidden="true">
        <MandalaSvg size={760} className="ornament-subtle" style={{ color: 'var(--gold)' } as React.CSSProperties} />
      </div>

      <div className="countdown-content relative z-10 mx-auto text-center">
        <p className="section-label countdown-eyebrow">THE WEDDING DAY APPROACHES</p>
        <h2 className="countdown-heading font-serif font-light">The hours until forever</h2>
        <p className="countdown-subheading font-serif italic">
          Until we gather for Bunny &amp; Raja’s Sumuhurtham
        </p>

        <div className="countdown-frame">
          <span className="countdown-frame-star countdown-frame-star-top" aria-hidden="true">✦</span>
          <div className="countdown-frame-inner">
            {timeLeft ? (
              <div className="countdown-values" role="timer" aria-label="Time remaining until the wedding ceremony">
                <CountdownUnit value={timeLeft.days} label="Days" />
                <CountdownUnit value={timeLeft.hours} label="Hours" />
                <CountdownUnit value={timeLeft.minutes} label="Minutes" />
                <CountdownUnit value={timeLeft.seconds} label="Seconds" />
              </div>
            ) : (
              <div className="countdown-now">
                <span className="section-label">THE DAY HAS ARRIVED</span>
                <p className="font-script">Let the celebrations begin</p>
              </div>
            )}

            <div className="countdown-rule" aria-hidden="true"><span>✦</span></div>

            <div className="countdown-schedule">
              <div className="countdown-schedule-event">
                <CalendarDays size={16} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <span className="countdown-schedule-date">FRIDAY · 18 DECEMBER 2026</span>
                  <span className="countdown-schedule-title">Dinner · 7:00 PM onwards</span>
                </div>
              </div>
              <div className="countdown-schedule-divider" aria-hidden="true" />
              <div className="countdown-schedule-event">
                <Clock3 size={16} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <span className="countdown-schedule-date">SATURDAY · 19 DECEMBER 2026</span>
                  <span className="countdown-schedule-title">Sumuhurtham · 4:38 AM</span>
                </div>
              </div>
            </div>

            <div className="countdown-venue">
              <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>{weddingConfig.venue.name} · {weddingConfig.venue.city}</span>
            </div>
          </div>
          <span className="countdown-frame-star countdown-frame-star-bottom" aria-hidden="true">✦</span>
        </div>
      </div>
    </section>
  );
};
