import React, { useState, useEffect } from 'react';
import { BatmanLogo } from './Icons';
import { ArrowRight, Menu, X } from 'lucide-react';

export default function Navbar({ activeSection = 'hero' }) {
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
          <BatmanLogo size={36} className="nav__logo-bat" />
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
