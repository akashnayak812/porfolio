import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { BatWingsSilhouette, SocialIcon } from './Icons';

export default function Contact({ personal, profiles }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    // Construct mailto link
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  const ghProfile = profiles.find((p) => p.icon === 'github');
  const liProfile = profiles.find((p) => p.icon === 'linkedin');

  return (
    <section className="contact" id="contact">
      <div className="contact__bg" aria-hidden="true">
        <img src="./assets/images/contact-bg.jpg" alt="" loading="lazy" />
      </div>

      <div className="container contact__content">
        <div>
          <p className="section-label reveal revealed">Get In Touch</p>
          <h2 className="contact__title reveal revealed">
            Let's Build Something <span className="gold">Meaningful.</span>
          </h2>
          <p className="contact__subtitle reveal revealed">
            Open to software engineering roles, hackathon collaborations, and tech discussions.
          </p>

          <div className="contact__links reveal revealed" id="contactLinks">
            {/* Email with Quick Copy */}
            <div
              className="contact__link"
              id="contact-email"
              style={{ cursor: 'pointer' }}
              onClick={handleCopyEmail}
            >
              <div className="contact__link-icon">
                <Mail size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div className="contact__link-label">Email (Click to copy)</div>
                <div className="contact__link-value">{personal.email}</div>
              </div>
              <button
                type="button"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: copiedEmail ? 'var(--gold-light)' : 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.8rem',
                }}
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            {/* Phone */}
            {personal.phone && (
              <a href={`tel:${personal.phone}`} className="contact__link" id="contact-phone">
                <div className="contact__link-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="contact__link-label">Phone</div>
                  <div className="contact__link-value">{personal.phone}</div>
                </div>
                <ArrowUpRight size={16} className="contact__link-arrow" />
              </a>
            )}

            {/* Location */}
            <div className="contact__link" id="contact-location">
              <div className="contact__link-icon">
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact__link-label">Based In</div>
                <div className="contact__link-value">{personal.location}</div>
              </div>
            </div>

            {/* GitHub */}
            {ghProfile && (
              <a
                href={ghProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
                id="contact-github"
              >
                <div className="contact__link-icon">
                  <SocialIcon name="github" size={20} />
                </div>
                <div>
                  <div className="contact__link-label">GitHub</div>
                  <div className="contact__link-value">github.com/{ghProfile.username}</div>
                </div>
                <ArrowUpRight size={16} className="contact__link-arrow" />
              </a>
            )}

            {/* LinkedIn */}
            {liProfile && (
              <a
                href={liProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
                id="contact-linkedin"
              >
                <div className="contact__link-icon">
                  <SocialIcon name="linkedin" size={20} />
                </div>
                <div>
                  <div className="contact__link-label">LinkedIn</div>
                  <div className="contact__link-value">linkedin.com/in/{liProfile.username}</div>
                </div>
                <ArrowUpRight size={16} className="contact__link-arrow" />
              </a>
            )}
          </div>
        </div>

        {/* Right side interactive message form & visual */}
        <div className="reveal revealed" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-xl)',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                color: 'var(--text-primary)',
                marginBottom: '1rem',
              }}
            >
              Send a Direct Message
            </h3>

            {formSubmitted ? (
              <div
                style={{
                  padding: '1.5rem',
                  background: 'var(--gold-glow)',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'center',
                }}
              >
                <Check size={32} color="var(--gold-light)" style={{ margin: '0 auto 0.5rem auto' }} />
                <h4 style={{ color: 'var(--gold-light)', marginBottom: '0.25rem' }}>Opening Email Client!</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Your draft message has been created. Send it to {personal.email}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '4px',
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Bruce Wayne"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      fontSize: '0.9rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '4px',
                    }}
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="bruce@wayneenterprises.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      fontSize: '0.9rem',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '4px',
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Let's build something extraordinary..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)',
                      fontSize: '0.9rem',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn--primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
                >
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </div>

          <div className="contact__visual reveal revealed" aria-hidden="true" style={{ opacity: 0.4 }}>
            <BatWingsSilhouette />
          </div>
        </div>
      </div>
    </section>
  );
}
