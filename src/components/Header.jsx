import { useEffect, useState } from 'react';
import { BUSINESS } from '../constants.js';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#manufacturing', label: 'Manufacturing' },
  { href: '#private-label', label: 'Private Label' },
  { href: '#process', label: 'Process' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__row">
        <a href="#top" className="site-header__mark">
          <span className="site-header__markTitle">Dar Attar</span>
          <span className="site-header__markSub">Perfume Factory</span>
        </a>

        <nav className="site-header__nav" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-outline site-header__cta">
          Call Now
        </a>

        <button
          className="site-header__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="site-header__mobileMenu" role="menu">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href={`tel:${BUSINESS.phoneTel}`} className="btn btn-primary">
            Call Now
          </a>
        </div>
      )}
    </header>
  );
}
