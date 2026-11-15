import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import CodingProfiles from './components/CodingProfiles';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticleEmbers from './components/ParticleEmbers';
import { PORTFOLIO_DATA } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio-app" style={{ position: 'relative' }}>
      {/* Film grain noise overlay */}
      <div className="noise-overlay" aria-hidden="true"></div>

      {/* Floating Gotham gold atmospheric embers */}
      <ParticleEmbers />

      {/* Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Hero Section with Three.js 3D Interactive Scene */}
      <Hero personal={PORTFOLIO_DATA.personal} />

      {/* About Section */}
      <About personal={PORTFOLIO_DATA.personal} />

      {/* Projects Section with 3D Tilt Cards & Themed Visual Banners */}
      <Projects projects={PORTFOLIO_DATA.projects} />

      {/* Skills Section */}
      <Skills skills={PORTFOLIO_DATA.skills} />

      {/* Coding Profiles Section */}
      <CodingProfiles profiles={PORTFOLIO_DATA.profiles} />

      {/* Achievements Section */}
      <Achievements
        achievements={PORTFOLIO_DATA.achievements}
        positions={PORTFOLIO_DATA.positions}
      />

      {/* Resume Section */}
      <ResumeSection resumePath={PORTFOLIO_DATA.personal.resumePath} />

      {/* Contact Section */}
      <Contact
        personal={PORTFOLIO_DATA.personal}
        profiles={PORTFOLIO_DATA.profiles}
      />

      {/* Footer */}
      <Footer name={PORTFOLIO_DATA.personal.name} />
    </div>
  );
}
