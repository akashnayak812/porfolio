import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X, Moon, Sun } from 'lucide-react';

export default function Navbar({ activeSection = 'hero' }) {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  const themeLabel = light ? 'Switch to dark mode' : 'Switch to light mode';
  useEffect(() => {
    const theme = light ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = light ? '#fffaf1' : '#0a0a0c';
    try { localStorage.setItem('portfolio-theme', theme); } catch {}
  }, [light]);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#hero', id: 'hero' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Profiles', href: '#codingProfiles', id: 'codingProfiles' },
    { label: 'Achievements', href: '#achievements', id: 'achievements' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`nav ${scrolled ? 'scrolled' : ''}`}
      id="nav"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="nav__inner">
        <a
          href="#hero"
          className="nav__logo"
          aria-label="Akash Degavath — Home"
          onClick={(e) => handleLinkClick(e, '#hero')}
        >
          <strong className="monogram">AD<span>.</span></strong>
        </a>

        <div className={`nav__links ${mobileMenuOpen ? 'open' : ''}`} id="navLinks" role="menubar">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav__link ${activeSection === item.id ? 'active' : ''}`}
              role="menuitem"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#resume"
            className="nav__cta"
            role="menuitem"
            id="navResumeCTA"
            onClick={(e) => handleLinkClick(e, '#resume')}
          >
            Let's Build
            <ArrowRight size={16} />
          </a>
        </div>

        <button className="themeToggle" title={themeLabel} aria-label={themeLabel}
          onClick={() => setLight(value => !value)}>
          {light ? <Moon size={20}/> : <Sun size={20}/>}
        </button>
        <button
          className={`nav__hamburger ${mobileMenuOpen ? 'open' : ''}`}
          id="navHamburger"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}
