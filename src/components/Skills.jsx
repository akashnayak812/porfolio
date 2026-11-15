import React, { useState } from 'react';
import {
  Code2,
  Globe,
  Wrench,
  Database,
  Cpu,
  Terminal,
  BookOpen,
  Search,
} from 'lucide-react';

const categoryIconMap = {
  'Programming Languages': Code2,
  'Frontend & Mobile': Globe,
  'Frontend Development': Globe,
  'Backend & APIs': Wrench,
  'Databases & ORM': Database,
  'AI & Machine Learning': Cpu,
  'Tools & Platforms': Terminal,
  'Core Computer Science': BookOpen,
};

export default function Skills({ skills }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSkills = skills.map((group) => {
    if (!searchTerm.trim()) return group;
    const matchingItems = group.items.filter((item) =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return {
      ...group,
      items: matchingItems,
    };
  }).filter((group) => group.items.length > 0);

  return (
    <section className="skills" id="skills">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: 'var(--space-2xl)',
          }}
        >
          <div>
            <p className="section-label reveal revealed">Tools & Technologies</p>
            <h2 className="section-title reveal revealed">
              <span className="gold">Skills</span> & Expertise
            </h2>
            <p className="section-subtitle reveal revealed">
              A stronger tomorrow builds on a broader toolkit.
            </p>
          </div>

          {/* Quick Search */}
          <div
            style={{
              position: 'relative',
              maxWidth: '280px',
              width: '100%',
            }}
          >
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              placeholder="Search skill (e.g. React, Python)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 1rem 0.5rem 2.25rem',
                fontSize: '0.85rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                outline: 'none',
              }}
            />
          </div>
        </div>

        <div className="skills__grid" id="skillsGrid">
          {filteredSkills.map((group, idx) => {
            const IconComponent = categoryIconMap[group.category] || Code2;
            return (
              <div
                key={group.category}
                className="skill-group reveal revealed"
                id={`skill-group-${idx}`}
              >
                <div className="skill-group__header">
                  <div className="skill-group__icon">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="skill-group__title">{group.category}</h3>
                </div>
                <div className="skill-group__items">
                  {group.items.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
