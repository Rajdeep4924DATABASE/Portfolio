import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Award, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useAnimations';

/* Animated project card */
const ProjectCard = ({ project, idx, onSelect }) => {
  const [ref, visible] = useScrollReveal();
  const [hovered, setHovered] = useState(false);
  const delay = (idx % 3) * 130; // 3-column stagger

  return (
    <div
      ref={ref}
      className={`glass-card reveal ${visible ? 'visible' : ''}`}
      onClick={() => onSelect(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        padding: '2rem',
        transitionDelay: `${delay}ms`,
        border: project.badge
          ? '1px solid var(--border-glow)'
          : hovered ? '1px solid rgba(0,240,255,0.3)' : '1px solid var(--border-glass)',
        boxShadow: hovered ? '0 20px 40px -15px rgba(0,240,255,0.2)' : 'var(--shadow-card)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--primary-cyan)', background: 'rgba(0,240,255,0.08)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid rgba(0,240,255,0.2)' }}>
          {project.category}
        </span>
        {project.badge && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: '#f59e0b', background: 'rgba(245,158,11,0.12)', padding: '0.25rem 0.65rem', borderRadius: 'var(--radius-full)', border: '1px solid rgba(245,158,11,0.3)', fontWeight: '600' }}>
            <Award size={12} />{project.badge}
          </span>
        )}
      </div>

      {/* Title */}
      <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>{project.title}</span>
        <ArrowUpRight size={20} style={{ color: hovered ? 'var(--primary-cyan)' : 'var(--text-muted)', transition: 'color 0.2s ease, transform 0.2s ease', transform: hovered ? 'translate(3px,-3px)' : 'none' }} />
      </h3>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem', flexGrow: 1 }}>
        {project.description}
      </p>

      {/* Tech pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {project.tech.map((t) => (
          <span key={t} style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
            #{t}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: hovered ? 'var(--primary-cyan)' : 'var(--text-muted)', fontWeight: '600', fontSize: '0.9rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-glass)', transition: 'color 0.2s ease' }}>
        <ExternalLink size={14} />
        <span>Explore Simulation Details</span>
      </div>
    </div>
  );
};

const Projects = ({ onSelectProject }) => {
  const [filter, setFilter] = useState('All');
  const [headerRef, headerVisible] = useScrollReveal();

  const categories = ['All', 'AR/VR & Simulation', '3D Simulation & Graphics', 'AI + AR/VR', 'Generative AI', 'Smart India Hackathon'];
  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter || (filter === 'Smart India Hackathon' && p.category.includes('Hackathon')));

  return (
    <section id="projects" style={{ padding: '5rem 0' }}>
      <div className="section-container">

        <div ref={headerRef} className={`reveal ${headerVisible ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-badge"><FolderGit2 size={14} /><span>Featured Portfolio Works</span></div>
          <h2 className="section-title">Immersive <span className="gradient-text">Projects</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            VR driving simulators, drone 3D environments, generative AI image pipelines, and AI chatbots — all built to production quality.
          </p>
        </div>

        {/* Filter buttons */}
        <div className={`reveal ${headerVisible ? 'visible' : ''} delay-200`} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.6rem', marginBottom: '3rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn ${filter === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.45rem 1.1rem', fontSize: '0.85rem' }}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} idx={idx} onSelect={onSelectProject} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
