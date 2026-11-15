import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SocialIcon } from './Icons';

export default function CodingProfiles({ profiles }) {
  return (
    <section className="profiles" id="codingProfiles">
      <div className="container">
        <p className="section-label reveal revealed">Coding Profiles</p>
        <h2 className="section-title reveal revealed">
          Where I <span className="gold">Code</span>
        </h2>
        <p
          className="section-subtitle reveal revealed"
          style={{ marginBottom: 'var(--space-2xl)' }}
        >
          Find my problem-solving journey, repositories, and competitive programming records across these platforms.
        </p>

        <div className="profiles__grid" id="profilesGrid">
          {profiles.map((profile) => (
            <a
              key={profile.name}
              href={profile.url}
              className="profile-card reveal revealed"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${profile.name} profile`}
              id={`profile-${profile.icon}`}
            >
              <div className="profile-card__icon">
                <SocialIcon name={profile.icon} size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <span className="profile-card__name">{profile.name}</span>
                {profile.username && (
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      marginTop: '2px',
                    }}
                  >
                    @{profile.username}
                  </div>
                )}
              </div>
              <ArrowUpRight size={18} className="profile-card__arrow" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
