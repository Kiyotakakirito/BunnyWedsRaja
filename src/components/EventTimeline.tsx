import React, { useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Clock3, MapPin, Sparkles, Utensils } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { MagicalAccents } from './MagicalAccents';

const eventsInOrder = [
  weddingConfig.events.find((event) => event.id === 'dinner'),
  weddingConfig.events.find((event) => event.id === 'wedding'),
].filter((event): event is (typeof weddingConfig.events)[number] => Boolean(event));

export const EventTimeline: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeEvent = eventsInOrder[activeIndex];

  const focusEvent = (index: number) => {
    const nextIndex = (index + eventsInOrder.length) % eventsInOrder.length;
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      focusEvent(index + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      focusEvent(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusEvent(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusEvent(eventsInOrder.length - 1);
    }
  };

  if (!activeEvent) return null;

  const isCeremony = activeEvent.id === 'wedding';
  const eventDate = isCeremony ? 'Saturday, 19 December 2026' : 'Friday, 18 December 2026';
  const eventDay = isCeremony ? 'EARLY HOURS OF SATURDAY' : 'FRIDAY EVENING';
  const EventIcon = isCeremony ? Sparkles : Utensils;

  return (
    <section
      id="celebrations"
      className="event-itinerary relative overflow-hidden px-5 py-24 md:py-32"
      aria-label="Wedding celebrations itinerary"
    >
      <MagicalAccents />
      <div className="event-itinerary-ornament" aria-hidden="true">✦</div>
      <div className="event-itinerary-inner mx-auto">
        <header className="event-itinerary-heading text-center">
          <p className="section-label mb-4">THE WEDDING CELEBRATIONS</p>
          <h2 className="font-serif font-light">A day to remember</h2>
          <p className="event-itinerary-intro font-serif italic">
            Two special moments, one beautiful celebration.
          </p>
          <div className="event-date-ribbon" aria-label="Celebrations on December 18 and 19, 2026">
            <CalendarDays size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>18 — 19 December 2026</span>
          </div>
        </header>

        <div className="event-selector" role="tablist" aria-label="Choose a celebration">
          <div className="event-selector-track" aria-hidden="true">
            <span className="event-selector-progress" style={{ transform: `scaleX(${activeIndex})` }} />
          </div>
          {eventsInOrder.map((event, index) => {
            const selected = index === activeIndex;
            const ceremony = event.id === 'wedding';
            return (
              <button
                key={event.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                id={`event-tab-${event.id}`}
                className={`event-step${selected ? ' is-active' : ''}${index < activeIndex ? ' is-complete' : ''}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="event-detail-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(eventKey) => handleTabKeyDown(eventKey, index)}
              >
                <span className="event-step-marker">
                  {ceremony ? <Sparkles size={17} strokeWidth={1.5} aria-hidden="true" /> : <Utensils size={17} strokeWidth={1.5} aria-hidden="true" />}
                </span>
                <span className="event-step-copy">
                  <span className="event-step-title">{event.name}</span>
                  <span className="event-step-time">{ceremony ? '4:38 AM · SAT 19' : '7:00 PM · FRI 18'}</span>
                </span>
              </button>
            );
          })}
        </div>

        <article
          key={activeEvent.id}
          id="event-detail-panel"
          className="event-detail-card"
          role="tabpanel"
          aria-labelledby={`event-tab-${activeEvent.id}`}
          aria-live="polite"
          tabIndex={0}
        >
          <div className="event-detail-topline">
            <span className="event-detail-kicker">
              <span className="event-detail-kicker-mark" aria-hidden="true">✦</span>
              {isCeremony ? 'THE AUSPICIOUS CEREMONY' : 'GATHER & CELEBRATE'}
            </span>
            <span className="event-detail-count">{String(activeIndex + 1).padStart(2, '0')} / {String(eventsInOrder.length).padStart(2, '0')}</span>
          </div>

          <div className="event-detail-main">
            <div className="event-detail-time-block">
              <span className="event-detail-day">{eventDay}</span>
              <p className="event-detail-time">{isCeremony ? '4:38 AM' : '7:00 PM'}</p>
              {!isCeremony && <p className="event-detail-time-qualifier">Onwards</p>}
              <p className="event-detail-date">{eventDate}</p>
            </div>
            <div className="event-detail-emblem" aria-hidden="true">
              <EventIcon size={30} strokeWidth={1.25} />
              <span>✦</span>
            </div>
          </div>

          <div className="event-detail-divider" aria-hidden="true"><span>✦</span></div>

          <div className="event-detail-info-grid">
            <div className="event-detail-info">
              <span className="event-detail-info-icon"><Clock3 size={16} strokeWidth={1.6} aria-hidden="true" /></span>
              <div>
                <p className="event-detail-label">{isCeremony ? 'MUHURTHAM' : 'DINNER'}</p>
                <p className="event-detail-value">{isCeremony ? '4:38 hrs' : '7:00 PM onwards'}</p>
                {isCeremony && <p className="event-detail-note">Early hours of Saturday</p>}
              </div>
            </div>
            <div className="event-detail-info">
              <span className="event-detail-info-icon"><MapPin size={16} strokeWidth={1.6} aria-hidden="true" /></span>
              <div>
                <p className="event-detail-label">THE VENUE</p>
                <p className="event-detail-value">{weddingConfig.venue.name}</p>
                <p className="event-detail-note">{weddingConfig.venue.area}, {weddingConfig.venue.city}</p>
              </div>
            </div>
          </div>

          <div className="event-detail-footer">
            <p>{isCeremony ? 'We look forward to sharing this sacred moment with you.' : 'Join us for dinner as the celebrations begin.'}</p>
            <div className="event-detail-navigation">
              <button
                className="event-nav-button"
                type="button"
                aria-label="Previous celebration"
                onClick={() => focusEvent(activeIndex - 1)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                className="event-nav-next"
                type="button"
                onClick={() => focusEvent(activeIndex + 1)}
              >
                {activeIndex === eventsInOrder.length - 1 ? 'BACK TO DINNER' : 'NEXT: SUMUHURTHAM'}
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
