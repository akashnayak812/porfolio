import ProjectArt from './ProjectArt';
import React, { useState } from 'react';
import {
  Github,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Layers,
  X,
  Code,
  Calendar,
} from 'lucide-react';

export default function Projects({ projects }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'AI & ML', 'Full-Stack', 'Mobile', 'Frontend'];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  // 3D Tilt handler on mouse move
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="projects__header">
          <div>
            <p className="section-label reveal revealed">Selected Work</p>
            <h2 className="section-title reveal revealed">
              Featured <span className="gold">Projects</span>
            </h2>
            <p className="section-subtitle reveal revealed">
              AI agents, full-stack systems, mobile apps, and developer platforms built with purpose.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              flexWrap: 'wrap',
              marginTop: '1rem',
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat} aria-pressed={activeFilter===cat}
                onClick={() => setActiveFilter(cat)}
                style={{
                  padding: '0.45rem 1.15rem',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  borderRadius: '999px',
                  border: '1px solid',
                  borderColor:
                    activeFilter === cat
                      ? 'var(--gold)'
                      : 'var(--border-subtle)',
                  background:
                    activeFilter === cat
                      ? 'var(--gold-glow-md)'
                      : 'var(--bg-card)',
                  color:
                    activeFilter === cat ? 'var(--gold-light)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {cat}
                {cat !== 'All' && (
                  <span
                    style={{
                      marginLeft: '6px',
                      fontSize: '0.75rem',
                      opacity: 0.75,
                    }}
                  >
                    ({projects.filter((p) => p.category === cat).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="projectMix" role="group" aria-label="Filter by share of projects">
          {categories.slice(1).map((category,i)=>{
            const count=projects.filter(p=>p.category===category).length
            const label=category+' · '+count+' of '+projects.length+' projects'
            return <button key={category} title={label} aria-label={label}
              aria-pressed={activeFilter===category}
              onClick={()=>setActiveFilter(activeFilter===category?'All':category)}
              style={{flex:count,color:['#ffb644','#74caba','#a698ff','#ef8883'][i],
                opacity:activeFilter==='All'||activeFilter===category?1:.25}}/>
          })}
        </div>
        <div className="projects__grid" id="projectsGrid">
          {filteredProjects.map((project, idx) => {


            return (
              <article
                key={project.id || idx}
                className="project-card reveal revealed"
                id={`project-${idx}`}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  transition: 'transform 0.15s ease-out, box-shadow 0.25s ease',
                  willChange: 'transform',
                }}
              >
                {/* Project Themed Image Banner */}
                <div
                  className="project-card__image"
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    background: 'var(--bg-secondary)',
                    aspectRatio: '16 / 9',
                    borderBottom: '1px solid var(--border-subtle)',
                    cursor: 'pointer',
                  }}
                  role="button" tabIndex={0} aria-label={`Explore ${project.title}`}
                  onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();setSelectedProject(project)}}}
                  onClick={() => setSelectedProject(project)}
                >
                  <ProjectArt project={project}/>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(10, 10, 12, 0.95) 0%, transparent 60%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      left: '16px',
                      right: '16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--gold)',
                        fontWeight: 700,
                        background: 'rgba(10, 10, 12, 0.75)',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      {project.category}
                    </span>
                    {project.featured && (
                      <span
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.75rem',
                          color: 'var(--gold-light)',
                          background: 'rgba(212, 168, 67, 0.2)',
                          border: '1px solid var(--border-gold)',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          backdropFilter: 'blur(4px)',
                          fontWeight: 600,
                        }}
                      >
                        <Sparkles size={12} /> Featured
                      </span>
                    )}
                  </div>
                </div>

                <div className="project-card__body">
                  <h3
                    className="project-card__title"
                    style={{ fontSize: '1.25rem', cursor: 'pointer' }}
                    onClick={() => setSelectedProject(project)}
                  >
                    {project.title}
                  </h3>

                  {project.tagline && (
                    <div
                      style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-gold)',
                        fontStyle: 'italic',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {project.tagline}
                    </div>
                  )}

                  <p
                    className="project-card__desc"
                    style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}
                  >
                    {project.description}
                  </p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul
                      style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '0.75rem 0 1rem 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem',
                      }}
                    >
                      {project.highlights.map((h, hIdx) => (
                        <li
                          key={hIdx}
                          style={{
                            fontSize: '0.825rem',
                            color: 'var(--text-primary)',
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '6px',
                          }}
                        >
                          <CheckCircle2
                            size={14}
                            style={{
                              color: 'var(--gold)',
                              flexShrink: 0,
                              marginTop: '2px',
                            }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="project-card__tech">
                    {project.techStack.map((tech, tIdx) => (
                      <span key={tIdx} className="project-card__tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__links">
                    {project.github && (
                      <a
                        href={project.github}
                        className="project-card__link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github size={16} /> GitHub
                      </a>
                    )}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        className="project-card__link"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View live demo of ${project.title}`}
                        style={{
                          color: 'var(--gold-light)',
                          borderColor: 'var(--border-gold)',
                        }}
                      >
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Project Modal */}
        {selectedProject && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(8px)',
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
            onClick={() => setSelectedProject(null)}
          >
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-gold)',
                borderRadius: 'var(--radius-lg)',
                maxWidth: '700px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.9), 0 0 30px rgba(212, 168, 67, 0.25)',
                position: 'relative',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Banner */}
              <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden' }}>
                <img
                  src={`./assets/images/projects/${selectedProject.id}.svg`}
                  alt={selectedProject.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'rgba(10, 10, 12, 0.8)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: 'var(--space-xl)' }}>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--gold)',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                    }}
                  >
                    {selectedProject.category}
                  </span>
                  {selectedProject.featured && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--gold-light)' }}>• Featured Project</span>
                  )}
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {selectedProject.title}
                </h2>

                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1.25rem' }}>
                  {selectedProject.description}
                </p>

                {selectedProject.highlights && (
                  <div style={{ marginBottom: '1.5rem' }}>
                    <h4
                      style={{
                        fontSize: '0.9rem',
                        color: 'var(--gold)',
                        marginBottom: '0.5rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Key Technical Achievements
                    </h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {selectedProject.highlights.map((h, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                          <CheckCircle2 size={16} color="var(--gold)" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div style={{ marginBottom: '1.5rem' }}>
                  <h4
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--gold)',
                      marginBottom: '0.5rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Technology Stack
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {selectedProject.techStack.map((t, i) => (
                      <span key={i} className="skill-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                      style={{ flex: 1, justifyContent: 'center' }}
                    >
                      <Github size={18} /> View on GitHub
                    </a>
                  )}
                  {selectedProject.liveDemo && (
                    <a
                      href={selectedProject.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--outline"
                      style={{ flex: 1, justifyContent: 'center', borderColor: 'var(--border-gold)' }}
                    >
                      <ExternalLink size={18} /> Launch Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
