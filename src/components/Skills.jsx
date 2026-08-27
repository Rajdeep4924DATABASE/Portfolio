import React, { useState } from 'react';
import {
  Gamepad2, BrainCircuit, Boxes, Code2, Globe, Wrench,
  Sparkles, Filter, Headset, Scan, Network, MessageSquare,
  Workflow, Box, Monitor, Layers, Cpu, Zap, Wind
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useAnimations';
import { skillCategories } from '../data/portfolioData';

// Map lucide name → component
const lucideMap = {
  Gamepad2, BrainCircuit, Boxes, Code2, Globe, Wrench,
  Sparkles, Headset, Scan, Network, MessageSquare,
  Workflow, Box, Monitor, Layers, Cpu, Zap, Wind
};

const categoryIconMap = {
  Gamepad2, BrainCircuit, Boxes, Code2, Globe, Wrench
};

// Individual skill logo tile
const SkillTile = ({ skill }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={skill.name}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '1rem 0.75rem',
        borderRadius: 'var(--radius-md)',
        background: hovered ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
        border: hovered ? `1px solid ${skill.color}50` : '1px solid var(--border-glass)',
        cursor: 'default',
        transition: 'all 0.22s ease',
        transform: hovered ? 'translateY(-4px) scale(1.06)' : 'none',
        boxShadow: hovered ? `0 8px 24px -8px ${skill.color}55` : 'none',
        minWidth: '80px',
        flex: '1 1 80px',
        maxWidth: '110px',
      }}
    >
      {/* Logo */}
      {skill.devicon ? (
        <i
          className={skill.devicon}
          style={{
            fontSize: '2.4rem',
            color: hovered ? skill.color : '#cbd5e1',
            transition: 'color 0.22s ease',
          }}
        />
      ) : (
        (() => {
          const LucideIcon = lucideMap[skill.lucide];
          return LucideIcon ? (
            <LucideIcon
              size={38}
              style={{
                color: hovered ? skill.color : '#cbd5e1',
                transition: 'color 0.22s ease',
                strokeWidth: 1.5,
              }}
            />
          ) : null;
        })()
      )}

      {/* Skill name label (small, always visible) */}
      <span style={{
        fontSize: '0.72rem',
        fontWeight: '600',
        color: hovered ? skill.color : 'var(--text-dim)',
        textAlign: 'center',
        lineHeight: 1.3,
        transition: 'color 0.22s ease',
        letterSpacing: '0.01em',
      }}>
        {skill.name}
      </span>
    </div>
  );
};

/* Animated wrapper for each skill category card */
const AnimatedSkillCard = ({ category, idx }) => {
  const [ref, visible] = useScrollReveal();
  const CategoryIcon = categoryIconMap[category.icon] || Code2;
  const delay = idx * 120;

  return (
    <div
      ref={ref}
      className={`glass-card reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-glass)' }}>
        <div style={{ padding: '0.65rem', borderRadius: 'var(--radius-md)', background: 'rgba(0, 240, 255, 0.1)', color: 'var(--primary-cyan)', border: '1px solid rgba(0, 240, 255, 0.2)', transition: 'transform 0.3s ease' }}>
          <CategoryIcon size={22} />
        </div>
        <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>{category.title}</h3>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', justifyContent: 'flex-start' }}>
        {category.skills.map((skill, si) => (
          <div
            key={skill.name}
            className={`reveal-scale ${visible ? 'visible' : ''}`}
            style={{ transitionDelay: `${delay + si * 60}ms` }}
          >
            <SkillTile skill={skill} />
          </div>
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');
  const categories = ['All', ...skillCategories.map(c => c.title)];
  const filteredCategories = activeTab === 'All'
    ? skillCategories
    : skillCategories.filter(c => c.title === activeTab);

  return (
    <section id="skills" style={{ padding: '5rem 0' }}>
      <div className="section-container">

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Technical Expertise</span>
          </div>
          <h2 className="section-title">Skills & <span className="gradient-text">Technologies</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Hover over any logo to highlight it. Spanning immersive spatial graphics, artificial intelligence, game engines, and modern web development.
          </p>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.65rem', marginBottom: '3rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`btn ${activeTab === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ padding: '0.45rem 1.1rem', fontSize: '0.85rem' }}
            >
              {cat === 'All' && <Filter size={14} />}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.75rem' }}>
          {filteredCategories.map((category, idx) => (
            <AnimatedSkillCard key={category.title} category={category} idx={idx} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
