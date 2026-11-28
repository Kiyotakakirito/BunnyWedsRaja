import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { MagicalAccents } from './MagicalAccents';

const { venue } = weddingConfig;

export const VenueSection: React.FC = () => {
  const venueSearch = `${venue.name}, ${venue.address}, ${venue.area}, ${venue.city}, ${venue.state}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(venueSearch)}&z=15&output=embed`;

  return (
    <section
      id="venue"
      className="relative overflow-hidden py-28 px-4"
      style={{ background: 'var(--bg-secondary)' }}
      aria-label="Wedding venue"
    >
      <MagicalAccents />
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="section-label mb-3" style={{ color: 'var(--gold)' }}>The Venue</p>
          <h2
            className="font-serif font-light"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', color: 'var(--text-main)', lineHeight: 1.2 }}
          >
            {venue.name}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <MapPin size={14} style={{ color: 'var(--gold)' }} aria-hidden />
            <p className="font-serif italic text-sm" style={{ color: 'var(--text-secondary)' }}>
              {venue.address}, {venue.area}, {venue.city}, {venue.state}
            </p>
          </div>
        </div>

        {/* Two column layout */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Map */}
          <div>
            <div
              className="map-frame relative overflow-hidden"
              style={{ aspectRatio: '4/3', borderRadius: '2px' }}
            >
              {/* Outer frame */}
              <div className="absolute inset-0 z-10 pointer-events-none" style={{
                border: '1px solid rgba(127,63,77,0.4)',
                boxShadow: 'inset 0 0 0 4px rgba(127,63,77,0.08)',
              }} />
              <iframe
                title={`Map showing ${venue.name}`}
                src={googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Venue details */}
          <div className="space-y-6">
            {/* Address card */}
            <div
              className="p-6"
              style={{
                background: 'var(--bg-paper)',
                border: '1px solid rgba(127,63,77,0.2)',
                boxShadow: '0 4px 16px rgba(50,31,40,0.06)',
              }}
            >
              <p className="section-label mb-4" style={{ color: 'var(--gold)', fontSize: '0.6rem' }}>Full Address</p>
              <div className="space-y-1">
                <p className="font-serif font-medium" style={{ color: 'var(--text-main)' }}>{venue.name}</p>
                <p className="font-serif text-sm" style={{ color: 'var(--text-secondary)' }}>{venue.address}</p>
                <p className="font-serif text-sm" style={{ color: 'var(--text-secondary)' }}>{venue.area}</p>
                <p className="font-serif text-sm" style={{ color: 'var(--text-secondary)' }}>{venue.city}, {venue.state}</p>
                <p className="font-serif text-sm" style={{ color: 'var(--text-secondary)' }}>{venue.country}</p>
              </div>
            </div>

            {/* Ceremony card */}
            <div
              className="p-6"
              style={{
                background: 'var(--bg-paper)',
                border: '1px solid rgba(127,63,77,0.2)',
                boxShadow: '0 4px 16px rgba(50,31,40,0.06)',
              }}
            >
              <p className="section-label mb-3" style={{ color: 'var(--gold)', fontSize: '0.6rem' }}>Wedding Ceremony</p>
              <p className="font-serif" style={{ color: 'var(--text-main)' }}>{weddingConfig.weddingDateLongDisplay}</p>
              <p className="font-serif text-sm mt-1" style={{ color: 'var(--terracotta)' }}>
                Muhurtham: {weddingConfig.muhurthamTime}
              </p>
              <p className="font-serif italic text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                {weddingConfig.muhurthamNote}
              </p>
            </div>

            {/* Get Directions button */}
            <a
              href={venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center justify-center gap-3 px-8 py-4 w-full"
              style={{ textDecoration: 'none', display: 'flex' }}
              aria-label="Get directions to the venue"
            >
              <Navigation size={14} aria-hidden />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
