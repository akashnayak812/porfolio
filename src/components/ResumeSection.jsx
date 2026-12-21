import React from 'react';
import { Download, ExternalLink, FileCheck } from 'lucide-react';

export default function ResumeSection({ resumePath = './assets/resume.pdf' }) {
  return (
    <section className="resume" id="resume">
      <div className="container">
        <div className="resume__card reveal revealed">
          <div className="resume__info">
            <p className="section-label">Verified Credentials</p>
            <h2 className="resume__title">
              Download My <span className="gold">Resume</span>
            </h2>
            <p className="resume__desc">
              Get a comprehensive overview of my education at Vasavi College of Engineering, full-stack & AI engineering projects, technical skills, and leadership in an ATS-optimized document.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '1.5rem',
                marginTop: '1rem',
                flexWrap: 'wrap',
                color: 'var(--text-muted)',
                fontSize: '0.85rem',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileCheck size={16} color="var(--gold)" /> ATS-Friendly PDF
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileCheck size={16} color="var(--gold)" /> Updated Late 2026
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileCheck size={16} color="var(--gold)" /> One Page Concise
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              alignItems: 'stretch',
            }}
          >
            <a
              href={resumePath}
              className="resume__btn"
              id="resumeDownloadBtn"
              download="Akash_Degavath_Resume.pdf"
              aria-label="Download resume as PDF"
            >
              <Download size={20} />
              Download Resume
            </a>

            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '0.6rem 1.25rem',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                textDecoration: 'none',
                transition: 'all var(--transition-fast)',
                background: 'var(--bg-card)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--gold-light)';
                e.currentTarget.style.borderColor = 'var(--gold)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <ExternalLink size={16} />
              Preview in Browser
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
