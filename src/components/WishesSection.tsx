import React, { useState, useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import { weddingConfig } from '../config/wedding';
import { submitWish, isSupabaseConfigured } from '../lib/supabase';
import { MandalaSvg, GoldDivider } from './Decorative';

gsap.registerPlugin(ScrollTrigger);

type FormState = 'idle' | 'submitting' | 'success' | 'error';

export const WishesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);
  const [formState, setFormState] = useState<FormState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [lastSubmitTime, setLastSubmitTime] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('.wishes-content', { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 1, stagger: 0.12,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const selectSuggestion = useCallback((s: string) => {
    if (selectedSuggestion === s) {
      setSelectedSuggestion(null);
      setMessage('');
    } else {
      setSelectedSuggestion(s);
      setMessage(s);
    }
  }, [selectedSuggestion]);

  const validate = (): string => {
    if (!name.trim()) return 'Please enter your name.';
    if (name.trim().length < 2) return 'Name must be at least 2 characters.';
    if (!message.trim()) return 'Please enter a message or select a blessing.';
    if (message.trim().length < 5) return 'Message is too short.';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) { setErrorMsg(err); return; }

    // Simple rate limit: 10 seconds
    const now = Date.now();
    if (now - lastSubmitTime < 10000) {
      setErrorMsg('Please wait a moment before sending again.');
      return;
    }

    setErrorMsg('');
    setFormState('submitting');

    try {
      const { error } = await submitWish({ guest_name: name.trim(), guest_message: message.trim() });
      if (error) throw error;
      setFormState('success');
      setLastSubmitTime(now);
      setName('');
      setMessage('');
      setSelectedSuggestion(null);
    } catch {
      if (!isSupabaseConfigured) {
        // Frontend preview mode
        setFormState('success');
        setLastSubmitTime(now);
      } else {
        setFormState('error');
        setErrorMsg('Could not send your message. Please try again.');
      }
    }
  };

  const whatsappMsg = encodeURIComponent(
    `Congratulations to ${weddingConfig.bride.firstName} & ${weddingConfig.groom.firstName} on their wedding! Wishing you both a lifetime of love and happiness! 💕`
  );
  const whatsappUrl = weddingConfig.contact.whatsappNumber
    ? `https://wa.me/${weddingConfig.contact.whatsappNumber}?text=${whatsappMsg}`
    : '';

  return (
    <section
      id="blessings"
      ref={sectionRef}
      className="relative py-28 px-4 overflow-hidden"
      style={{ background: 'var(--bg-paper)' }}
      aria-label="Send your blessings"
    >
      {/* Background mandala */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <MandalaSvg size={600} className="ornament-subtle" style={{ color: 'var(--gold)' } as React.CSSProperties} />
      </div>
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, rgba(239,246,255,0.4) 0%, rgba(239,246,255,0.9) 70%)',
      }} />

      <div className="relative z-10 max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="wishes-content section-label mb-3" style={{ opacity: 0, color: 'var(--gold)' }}>Guest Blessings</p>
          <h2
            className="wishes-content font-serif font-light"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--text-main)', opacity: 0, lineHeight: 1.2 }}
          >
            Send your blessings
          </h2>
          <p className="wishes-content font-serif italic mt-3" style={{ color: 'var(--text-secondary)', opacity: 0 }}>
            We would love to hear from you
          </p>
          <GoldDivider text="✦" className="wishes-content mt-6" />
        </div>

        {/* Success state */}
        {formState === 'success' ? (
          <div className="wishes-content text-center py-12 px-8" style={{
            background: 'var(--bg-paper)',
            border: '1px solid rgba(127,63,77,0.3)',
            boxShadow: '0 4px 24px rgba(50,31,40,0.08)',
          }}>
            <p className="font-script text-5xl mb-4" style={{ color: 'var(--gold)' }}>Thank You!</p>
            <p className="font-serif text-lg mb-2" style={{ color: 'var(--text-main)' }}>
              Your blessings mean the world to us 💕
            </p>
            <p className="font-serif italic text-sm" style={{ color: 'var(--text-secondary)' }}>
              — {weddingConfig.bride.firstName} &amp; {weddingConfig.groom.firstName}
            </p>
            {!isSupabaseConfigured && (
              <p className="mt-4 text-xs font-sans" style={{ color: 'var(--text-secondary)', opacity: 0.6 }}>
                (Backend not configured — message was not saved to database)
              </p>
            )}
            <button
              onClick={() => setFormState('idle')}
              className="btn-outline mt-6 px-6 py-2 text-xs"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Blessings form">
            {/* Name */}
            <div className="wishes-content" style={{ opacity: 0 }}>
              <label htmlFor="wish-name" className="section-label block mb-2" style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>
                Your Name *
              </label>
              <input
                id="wish-name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your full name"
                className="form-input w-full px-4 py-3 text-sm"
                style={{ fontFamily: 'var(--font-serif)' }}
                required
                autoComplete="name"
                disabled={formState === 'submitting'}
              />
            </div>

            {/* Blessing suggestions */}
            <div className="wishes-content" style={{ opacity: 0 }}>
              <p className="section-label mb-3" style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>Quick Blessings</p>
              <div className="flex flex-wrap gap-2">
                {weddingConfig.blessingSuggestions.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => selectSuggestion(s)}
                    className={`blessing-chip px-3 py-2 rounded-sm text-left ${selectedSuggestion === s ? 'selected' : ''}`}
                    style={{ fontSize: '0.7rem', lineHeight: 1.4 }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="wishes-content" style={{ opacity: 0 }}>
              <label htmlFor="wish-message" className="section-label block mb-2" style={{ fontSize: '0.6rem', color: 'var(--text-secondary)' }}>
                Your Message *
              </label>
              <textarea
                id="wish-message"
                value={message}
                onChange={e => { setMessage(e.target.value); setSelectedSuggestion(null); }}
                placeholder="Write your heartfelt blessings for the couple..."
                rows={4}
                className="form-input w-full px-4 py-3 text-sm resize-none"
                style={{ fontFamily: 'var(--font-serif)' }}
                required
                disabled={formState === 'submitting'}
              />
            </div>

            {/* Error */}
            {errorMsg && (
              <p role="alert" className="text-sm font-sans" style={{ color: 'var(--terracotta)', fontSize: '0.8rem' }}>
                ⚠ {errorMsg}
              </p>
            )}

            {/* Submit */}
            <div className="wishes-content space-y-3" style={{ opacity: 0 }}>
              <button
                type="submit"
                disabled={formState === 'submitting'}
                className="btn-gold w-full px-6 py-4"
                aria-busy={formState === 'submitting'}
              >
                {formState === 'submitting'
                  ? 'Sending your blessings...'
                  : `Send Wishes to ${weddingConfig.bride.firstName} & ${weddingConfig.groom.firstName}`}
              </button>

              {(weddingConfig.contact.whatsappNumber || weddingConfig.contact.phone) && (
                <div className="flex gap-3">
                  {weddingConfig.contact.whatsappNumber && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline flex-1 flex items-center justify-center gap-2 py-3 no-underline"
                      aria-label="Send wishes via WhatsApp"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      WhatsApp
                    </a>
                  )}
                  {weddingConfig.contact.phone && (
                    <a
                      href={`tel:${weddingConfig.contact.phone}`}
                      className="btn-outline flex-1 flex items-center justify-center gap-2 py-3 no-underline"
                      aria-label={`Call ${weddingConfig.contact.name}`}
                    >
                      <Phone size={14} aria-hidden />
                      Call Us
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Backend notice */}
            {!isSupabaseConfigured && (
              <p className="text-xs font-sans text-center" style={{ color: 'var(--text-secondary)', opacity: 0.5, fontSize: '0.65rem' }}>
                Backend not configured — messages will not be permanently stored.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
