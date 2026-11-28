import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { MusicToggle } from './MusicController';

interface NavigationMenuProps {
  musicPlaying: boolean;
  musicMuted: boolean;
  onToggleMusic: () => void;
}

const navItems = [
  { label: 'Invitation', href: '#invitation' },
  { label: 'Couple', href: '#couple' },
  { label: 'Countdown', href: '#countdown' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Celebrations', href: '#celebrations' },
  { label: 'Venue', href: '#venue' },
];

export const NavigationMenu: React.FC<NavigationMenuProps> = ({ musicPlaying, musicMuted, onToggleMusic }) => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.4 }
    );
    navItems.forEach(item => {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Animate menu open/close
  useEffect(() => {
    if (!menuRef.current) return;
    if (open) {
      gsap.fromTo(menuRef.current, { opacity: 0, y: -10, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.25, ease: 'power2.out',
      });
    }
  }, [open]);

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setOpen(false);
  };

  return (
    <nav className="site-controls fixed top-4 right-4 z-[150] flex items-center gap-2" aria-label="Main navigation and audio">
      <MusicToggle playing={musicPlaying} muted={musicMuted} onToggle={onToggleMusic} />
      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="music-btn nav-control-button flex items-center justify-center"
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        style={{ color: 'var(--gold)' }}
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Dropdown menu */}
      {open && (
        <div
          ref={menuRef}
          className="nav-menu absolute top-14 right-0 py-3 min-w-[180px] rounded-sm"
          role="menu"
        >
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              role="menuitem"
              className="block w-full text-left px-5 py-2.5 font-sans text-sm transition-colors hover:bg-black/5"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.78rem',
                letterSpacing: '0.08em',
                color: activeSection === item.href ? 'var(--gold)' : 'var(--text-main)',
                fontWeight: activeSection === item.href ? 500 : 400,
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
