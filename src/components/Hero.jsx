import React, { useEffect, useState, useRef } from 'react';
import {
  ArrowRight,
  FileText,
  Terminal,
  Shield,
  Zap,
  Sparkles,
  Code2,
  Cpu,
  GraduationCap,
  Award,
} from 'lucide-react';
import { BatWingsSilhouette, BatmanLogo } from './Icons';
import ThreeVisualizer from './ThreeVisualizer';

export default function Hero({ personal }) {
  const [offsetY, setOffsetY] = useState(0);
  const [typedTitle, setTypedTitle] = useState('');
  const avatarCardRef = useRef(null);

  const fullHeadline = 'Full-Stack Developer • AI Integration • System Architecture';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedTitle(fullHeadline.slice(0, index));
      index++;
      if (index > fullHeadline.length) clearInterval(interval);
    }, 35);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headlineLines = personal.heroHeadline.split('\n');

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Avatar 3D Tilt on Mouse Move
  const handleAvatarMouseMove = (e) => {
    const card = avatarCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
  };

  const handleAvatarMouseLeave = () => {
    const card = avatarCardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section className="hero" id="hero" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Three.js 3D Interactive Visualizer Scene */}
      <ThreeVisualizer />

      <div className="hero__bg" aria-hidden="true">
        <img
          className="hero__skyline"
          src="/assets/images/hero-skyline.jpg"
          alt=""
          loading="eager"
          style={{ transform: `translateY(${offsetY * 0.25}px)` }}
        />
        <div className="hero__gradient"></div>
        {/* Animated Sweeping Gotham Signal Beam */}
        <div
          className="hero__signal"
          style={{ animation: 'beamSweep 8s ease-in-out infinite alternate' }}
        ></div>
        <BatWingsSilhouette className="hero__bat-motif" />
      </div>

      <div
        className="container hero__content"
        style={{
          zIndex: 2,
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.35fr) minmax(0, 1fr)',
          alignItems: 'center',
          gap: 'var(--space-3xl)',
          width: '100%',
        }}
      >
        {/* Left Column: Details & Name */}
        <div>
          {/* Animated Status Pill */}
          <div
            className="reveal revealed"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(212, 168, 67, 0.1)',
              border: '1px solid var(--border-gold)',
              borderRadius: '999px',
              padding: '6px 16px',
              marginBottom: 'var(--space-md)',
              boxShadow: '0 0 20px rgba(212, 168, 67, 0.2)',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--gold)',
                boxShadow: '0 0 10px var(--gold)',
                animation: 'pulseGlow 2s infinite',
              }}
            />
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
              }}
            >
              Engineering Student • Problem Solver
            </span>
          </div>

          {/* User's Name Presentation */}
          <div style={{ marginBottom: '0.5rem' }}>
            <span
              style={{
                fontSize: '1.25rem',
                color: 'var(--text-secondary)',
                fontWeight: 400,
                letterSpacing: '0.04em',
              }}
            >
              Hi, I am
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                color: '#ffffff',
                textShadow: '0 0 40px rgba(212, 168, 67, 0.4), 0 0 80px rgba(0, 0, 0, 0.8)',
                letterSpacing: '-0.02em',
                marginTop: '4px',
              }}
            >
              Akash <span className="gold" style={{ color: 'var(--gold)' }}>Degavath</span>
            </h2>
          </div>

          {/* Dynamic Main Headline */}
          <h3
            className="hero__headline reveal revealed"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              lineHeight: 1.25,
              marginBottom: 'var(--space-md)',
              textShadow: '0 0 40px rgba(0, 0, 0, 0.8)',
            }}
          >
            {headlineLines.map((line, i) => (
              <React.Fragment key={i}>
                {i >= 2 ? (
                  <span
                    className="hero__gold"
                    style={{ textShadow: '0 0 30px rgba(212, 168, 67, 0.4)' }}
                  >
                    {line}
                  </span>
                ) : (
                  line
                )}
                {i < headlineLines.length - 1 && ' '}
              </React.Fragment>
            ))}
          </h3>

          {/* Typing Tagline */}
          <div
            style={{
              fontFamily: 'monospace',
              color: 'var(--gold)',
              fontSize: '0.95rem',
              marginBottom: 'var(--space-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Terminal size={16} />
            <span>{typedTitle}</span>
            <span style={{ animation: 'blink 1s infinite', color: 'var(--gold-light)' }}>_</span>
          </div>

          <p className="hero__subtext reveal revealed" style={{ maxWidth: '640px' }}>
            {personal.heroSubtext}
          </p>

          {/* Quick Highlights Pills */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              margin: 'var(--space-lg) 0 var(--space-xl) 0',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(22, 22, 26, 0.8)',
                border: '1px solid var(--border-subtle)',
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
              }}
            >
              <Zap size={14} color="var(--gold)" />
              <span>AI Agriculture & Multi-Agent Platforms</span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(22, 22, 26, 0.8)',
                border: '1px solid var(--border-subtle)',
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
              }}
            >
              <Shield size={14} color="var(--gold)" />
              <span>350+ DSA Problems Solved</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hero__actions reveal revealed">
            <button
              onClick={() => scrollTo('projects')}
              className="btn btn--primary"
              id="heroExploreBtn"
              style={{
                boxShadow: '0 0 25px rgba(212, 168, 67, 0.35)',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              Explore My Work
              <ArrowRight size={16} />
            </button>
            <a
              href={personal.resumePath}
              download="Akash_Degavath_Resume.pdf"
              className="btn btn--outline"
              id="heroResumeBtn"
            >
              <FileText size={16} />
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Column: Hero Profile Image Avatar Card */}
        <div
          className="reveal revealed"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <div
            ref={avatarCardRef}
            onMouseMove={handleAvatarMouseMove}
            onMouseLeave={handleAvatarMouseLeave}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '380px',
              aspectRatio: '1',
              borderRadius: '28px',
              padding: '16px',
              background: 'radial-gradient(circle at 50% 30%, #1c1c24 0%, #0d0d12 100%)',
              border: '2px solid var(--border-gold)',
              boxShadow:
                '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 40px rgba(212, 168, 67, 0.25), inset 0 0 20px rgba(212, 168, 67, 0.1)',
              transition: 'transform 0.15s ease-out, box-shadow 0.3s ease',
              willChange: 'transform',
            }}
          >
            {/* Ambient Rotating Cybernetic Halo Ring */}
            <div
              style={{
                position: 'absolute',
                inset: '-12px',
                borderRadius: '34px',
                border: '1px dashed var(--gold)',
                opacity: 0.45,
                animation: 'spinSlow 25s linear infinite',
                pointerEvents: 'none',
              }}
            />

            {/* Inner Profile Image Frame */}
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative',
                background: '#111116',
                border: '1px solid rgba(212, 168, 67, 0.3)',
              }}
            >
              <img
                src={personal.avatar || '/assets/images/profile.jpg'}
                alt={personal.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  filter: 'contrast(1.05) brightness(1.02)',
                  transition: 'transform 0.5s ease',
                }}
              />
              {/* Subtle dark gradient overlay at bottom */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(10, 10, 12, 0.9) 0%, rgba(10, 10, 12, 0.2) 40%, transparent 100%)',
                }}
              />

              {/* Bat logo watermark on bottom right */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  right: '14px',
                  opacity: 0.4,
                  color: 'var(--gold)',
                }}
              >
                <BatmanLogo size={28} />
              </div>

              {/* Name caption on bottom of avatar */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '14px',
                  left: '16px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    letterSpacing: '0.02em',
                  }}
                >
                  {personal.name}
                </div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--gold-light)',
                    fontWeight: 500,
                  }}
                >
                  Vasavi College of Eng.
                </div>
              </div>
            </div>

            {/* Floating Floating Tech Badge 1: Top Left */}
            <div
              style={{
                position: 'absolute',
                top: '-12px',
                left: '-16px',
                background: 'rgba(22, 22, 28, 0.95)',
                border: '1px solid var(--border-gold)',
                borderRadius: '999px',
                padding: '6px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.75rem',
                color: 'var(--gold-light)',
                fontWeight: 600,
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.7)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Code2 size={14} color="var(--gold)" />
              <span>React & Next.js</span>
            </div>

            {/* Floating Tech Badge 2: Top Right */}
            <div
              style={{
                position: 'absolute',
                top: '-12px',
                right: '-16px',
                background: 'rgba(22, 22, 28, 0.95)',
                border: '1px solid var(--border-gold)',
                borderRadius: '999px',
                padding: '6px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.75rem',
                color: 'var(--gold-light)',
                fontWeight: 600,
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.7)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <Cpu size={14} color="#38bdf8" />
              <span>AI & TensorFlow</span>
            </div>

            {/* Status Pill: Bottom Center */}
            <div
              style={{
                position: 'absolute',
                bottom: '-14px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'rgba(17, 17, 21, 0.95)',
                border: '1px solid var(--border-gold)',
                borderRadius: '999px',
                padding: '6px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.75rem',
                color: '#ffffff',
                fontWeight: 600,
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.8), 0 0 15px rgba(212, 168, 67, 0.25)',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#10b981',
                  boxShadow: '0 0 10px #10b981',
                  animation: 'pulseGlow 2s infinite',
                }}
              />
              <span>Open to Software Roles</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="hero__scroll-hint reveal revealed"
        onClick={() => scrollTo('about')}
        style={{ cursor: 'pointer', zIndex: 2 }}
      >
        <span className="scroll-line" aria-hidden="true"></span>
        Scroll to explore
      </div>
    </section>
  );
}
