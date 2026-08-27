import React from 'react';
import { Terminal, ArrowUp, Github, Linkedin, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#04060c', borderTop: '1px solid var(--border-glass)', padding: '3rem 0 2rem' }}>
      <div className="section-container" style={{ padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', marginBottom: '2rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Terminal size={22} style={{ color: 'var(--primary-cyan)' }} />
            <span style={{ fontSize: '1.2rem', fontWeight: '800' }}>Rajdeep Kumar</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>| B.Tech CSE (AI/ML)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <a href="#about" className="nav-link" style={{ fontSize: '0.88rem' }}>About</a>
            <a href="#skills" className="nav-link" style={{ fontSize: '0.88rem' }}>Skills</a>
            <a href="#projects" className="nav-link" style={{ fontSize: '0.88rem' }}>Projects</a>
            <a href="#contact" className="nav-link" style={{ fontSize: '0.88rem' }}>Contact</a>
          </div>

          <button
            onClick={scrollToTop}
            className="btn btn-secondary"
            style={{ width: '40px', height: '40px', padding: 0, borderRadius: '50%' }}
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>

        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
          <div>
            © {new Date().getFullYear()} Rajdeep Kumar. All rights reserved. Built with React & Modern CSS.
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-dim)', textDecoration: 'none' }}>
              GitHub
            </a>
            <span>•</span>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-dim)', textDecoration: 'none' }}>
              LinkedIn
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
