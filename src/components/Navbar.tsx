'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing',  href: '#pricing'  },
  { label: 'Proof',    href: '#proof'    },
  { label: 'Docs',     href: '#'         },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <nav className={`container ${styles.inner}`} aria-label="Main navigation">
        {/* Logo */}
        <a href="/" className={styles.logo} aria-label="NeuralFlow AI home">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="url(#logoGrad)"/>
            <circle cx="16" cy="10" r="3" fill="#0D1A1F" opacity="0.9"/>
            <circle cx="9"  cy="22" r="3" fill="#0D1A1F" opacity="0.7"/>
            <circle cx="23" cy="22" r="3" fill="#0D1A1F" opacity="0.7"/>
            <line x1="16" y1="13" x2="9"  y2="19" stroke="#0D1A1F" strokeWidth="1.5" opacity="0.5"/>
            <line x1="16" y1="13" x2="23" y2="19" stroke="#0D1A1F" strokeWidth="1.5" opacity="0.5"/>
            <line x1="9"  y1="22" x2="23" y2="22" stroke="#0D1A1F" strokeWidth="1.5" opacity="0.5"/>
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
                <stop offset="0%"   stopColor="#FFC801"/>
                <stop offset="100%" stopColor="#FF9932"/>
              </linearGradient>
            </defs>
          </svg>
          <span>NeuralFlow</span>
        </a>

        {/* Desktop Links */}
        <ul className={styles.links} role="list">
          {NAV_LINKS.map(l => (
            <li key={l.label}>
              <a href={l.href} className={styles.link}>{l.label}</a>
            </li>
          ))}
        </ul>

        {/* Search + CTA */}
        <div className={styles.cta}>
          <button aria-label="Search" style={{background:'none',border:'none',cursor:'pointer',padding:'8px',display:'flex',alignItems:'center'}}>
            <img src="/svgs/search.svg" width="18" height="18" alt="Search"
                 style={{filter:'invert(80%) sepia(10%) saturate(200%) hue-rotate(140deg)'}} />
          </button>
          <a href="#pricing" className="btn-secondary" style={{padding:'10px 20px',fontSize:'0.85rem'}}>Sign In</a>
          <a href="#pricing" className="btn-primary"   style={{padding:'10px 20px',fontSize:'0.85rem'}}>Start Free</a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMobileOpen(o => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <img
              className={styles.menuIcon}
              src="/svgs/x-mark.svg"
              width="22"
              height="22"
              alt=""
              aria-hidden="true"
            />
          ) : (
            <>
              <span className={styles.bar}/>
              <span className={styles.bar}/>
              <span className={styles.bar}/>
            </>
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className={styles.mobileMenu} role="dialog" aria-label="Mobile navigation">
          <ul role="list">
            {NAV_LINKS.map(l => (
              <li key={l.label}>
                <a href={l.href} className={styles.mobileLink} onClick={() => setMobileOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.mobileCta}>
            <a href="#pricing" className="btn-primary" style={{width:'100%',justifyContent:'center'}}>
              Start Free Trial
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
