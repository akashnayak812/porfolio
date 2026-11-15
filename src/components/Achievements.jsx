import React from 'react';
import { Trophy, Award, Users, Flame, CheckCircle, GitFork } from 'lucide-react';

const categoryIconMap = {
  hackathon: Flame,
  leadership: Users,
  award: Trophy,
  certification: Award,
};

export default function Achievements({ achievements, positions }) {
  return (
    <section className="achievements" id="achievements">
      <div className="container">
        {/* Achievements */}
        <p className="section-label reveal revealed">Milestones & Honors</p>
        <h2 className="section-title reveal revealed">
          Achievements & <span className="gold">Awards</span>
        </h2>
        <p
          className="section-subtitle reveal revealed"
          style={{ marginBottom: 'var(--space-2xl)' }}
        >
          National hackathons, competitive programming, and global leadership initiatives.
        </p>

        <div className="achievements__grid" id="achievementsGrid">
          {achievements.map((item, idx) => {
            const IconComponent = categoryIconMap[item.category] || Trophy;
            return (
              <div
                key={idx}
                className="achievement-card reveal revealed"
                id={`achievement-${idx}`}
              >
                <div className="achievement-card__category">
                  <IconComponent size={16} />
                  <span>{item.category.toUpperCase()}</span>
                </div>
                <h3 className="achievement-card__title">{item.title}</h3>
                {item.role && (
                  <div
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--gold)',
                      fontWeight: 500,
                      marginBottom: '0.5rem',
                    }}
                  >
                    {item.role}
                  </div>
                )}
                <p className="achievement-card__desc">{item.description}</p>
                <span className="achievement-card__date">{item.date}</span>
              </div>
            );
          })}
        </div>

        {/* Positions of Responsibility */}
        {positions && positions.length > 0 && (
          <div style={{ marginTop: 'var(--space-4xl)' }}>
            <p className="section-label reveal revealed">Leadership & Service</p>
            <h2 className="section-title reveal revealed">
              Positions of <span className="gold">Responsibility</span>
            </h2>
            <p
              className="section-subtitle reveal revealed"
              style={{ marginBottom: 'var(--space-2xl)' }}
            >
              Driving student communities, open source contributions, and social impact.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--space-lg)',
              }}
            >
              {positions.map((pos, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-xl)',
                    transition: 'all var(--transition-med)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      marginBottom: '0.5rem',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--gold)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        fontWeight: 600,
                      }}
                    >
                      {pos.period}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.2rem',
                      color: 'var(--text-primary)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {pos.role}
                  </h3>
                  <div
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--gold-light)',
                      marginBottom: '0.75rem',
                      fontWeight: 500,
                    }}
                  >
                    {pos.organization}
                  </div>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      lineHeight: '1.6',
                    }}
                  >
                    {pos.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
