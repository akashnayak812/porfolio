import React from 'react';
import {
  GraduationCap,
  MapPin,
  Award,
  Terminal,
  Calendar,
  Building2,
  CheckCircle,
  Mail,
  Phone,
} from 'lucide-react';
import { BatmanLogo } from './Icons';

export default function About({ personal }) {
  return (
    <>
      <div className="gold-divider" aria-hidden="true"></div>
      <section className="about" id="about">
        <div className="container">
          <div className="about__grid">
            {/* Left: Bio & Academic Milestones */}
            <div>
              <p className="section-label reveal revealed">Who I Am</p>
              <h2 className="section-title reveal revealed">
                About <span className="gold">Akash Degavath</span>
              </h2>
              <p className="about__bio reveal revealed">{personal.aboutBio}</p>

              <div className="about__interests reveal revealed">
                {personal.aboutInterests.map((interest, idx) => (
                  <span key={idx} className="about__interest-tag">
                    {interest}
                  </span>
                ))}
              </div>

              {/* Education Subsections */}
              <div style={{ marginTop: 'var(--space-2xl)' }}>
                <p className="section-label" style={{ marginBottom: 'var(--space-md)' }}>
                  Academic Background
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                  {personal.education.map((edu, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '1.25rem',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-md)',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          marginBottom: '0.25rem',
                        }}
                      >
                        <h4
                          style={{
                            fontFamily: 'var(--font-heading)',
                            color: 'var(--text-primary)',
                            fontSize: '1.1rem',
                            fontWeight: 600,
                          }}
                        >
                          {edu.institution}
                        </h4>
                        <span
                          style={{
                            fontSize: '0.85rem',
                            color: 'var(--gold)',
                            fontWeight: 500,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <Calendar size={14} /> {edu.period}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: '0.95rem',
                          color: 'var(--text-secondary)',
                          marginBottom: '0.5rem',
                        }}
                      >
                        {edu.degree}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          gap: '1rem',
                          fontSize: '0.85rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <span style={{ color: 'var(--gold-light)', fontWeight: 600 }}>
                          {edu.score}
                        </span>
                        <span>•</span>
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Identity Profile Card & Stats Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
              {/* Profile Card */}
              <div
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-gold)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 'var(--space-xl)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-lg)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(212, 168, 67, 0.1)',
                  flexWrap: 'wrap',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    padding: '3px',
                    background: 'linear-gradient(135deg, var(--gold) 0%, #38bdf8 100%)',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={personal.avatar || './assets/images/profile.jpg'}
                    alt={personal.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '2px',
                      right: '2px',
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: '#10b981',
                      border: '2px solid #0a0a0c',
                      boxShadow: '0 0 8px #10b981',
                    }}
                    title="Active & Available"
                  />
                </div>

                <div style={{ flex: 1, minWidth: '180px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        color: '#ffffff',
                      }}
                    >
                      {personal.name}
                    </h3>
                    <CheckCircle size={16} color="var(--gold)" />
                  </div>
                  <div
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--gold-light)',
                      fontWeight: 500,
                      marginBottom: '4px',
                    }}
                  >
                    Vasavi College of Engineering
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Hyderabad, Telangana, India
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="about__stats reveal revealed" id="aboutStats" style={{ margin: 0 }}>
                <div className="about__stat">
                  <div className="about__stat-icon">
                    <GraduationCap size={24} />
                  </div>
                  <div className="about__stat-label">Degree</div>
                  <div className="about__stat-value">B.E. in CSE</div>
                </div>

                <div className="about__stat">
                  <div className="about__stat-icon">
                    <Award size={24} />
                  </div>
                  <div className="about__stat-label">Current CGPA</div>
                  <div className="about__stat-value">{personal.cgpa}</div>
                </div>

                <div className="about__stat">
                  <div className="about__stat-icon">
                    <Terminal size={24} />
                  </div>
                  <div className="about__stat-label">DSA Solved</div>
                  <div className="about__stat-value">350+ Problems</div>
                </div>

                <div className="about__stat">
                  <div className="about__stat-icon">
                    <MapPin size={24} />
                  </div>
                  <div className="about__stat-label">Location</div>
                  <div className="about__stat-value">{personal.location}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
