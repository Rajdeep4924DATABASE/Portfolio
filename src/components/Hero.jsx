import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ArrowRight, FileText, Gamepad2, BrainCircuit, Box } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import ParticleCanvas from './ParticleCanvas';

const Hero = ({ onOpenResume }) => {
  const titles = [
    "AR/VR & Game Developer",
    "AI / ML Specialist",
    "Real-Time 3D Simulation Engineer",
    "Generative AI Explorer"
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    let timer;
    if (isDeleting) {
      timer = setTimeout(() => setDisplayText(currentTitle.substring(0, displayText.length - 1)), 40);
    } else {
      timer = setTimeout(() => setDisplayText(currentTitle.substring(0, displayText.length + 1)), 80);
    }
    if (!isDeleting && displayText === currentTitle) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex]);

  /* shared entrance style helper */
  const entrance = (delay = 0, dir = 'up') => ({
    opacity: mounted ? 1 : 0,
    transform: mounted
      ? 'translate(0,0)'
      : dir === 'up' ? 'translateY(30px)' : dir === 'right' ? 'translateX(-30px)' : 'translateX(30px)',
    transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
  });

  return (
    <section
      id="hero"
      style={{ paddingTop: '8rem', paddingBottom: '5rem', minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}
    >
      {/* Animated Particle Canvas */}
      <ParticleCanvas />

      <div className="section-container" style={{ width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>

          {/* ── Left Column ── */}
          <div>
            <div style={entrance(0)} className="section-badge">
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981', animation: 'pulse-ring 2s infinite' }}></span>
              <span>Available for AR/VR & AI Opportunities</span>
            </div>

            <h1 style={{ ...entrance(120), fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: '800', lineHeight: 1.1, marginBottom: '1rem' }}>
              Hi, I'm <span className="gradient-text" style={{ animation: 'gradientShift 5s ease infinite', backgroundSize: '200% auto' }}>
                {personalInfo.name}
              </span>
            </h1>

            <div style={{ ...entrance(240), fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '1.5rem', minHeight: '2.5rem', display: 'flex', alignItems: 'center' }}>
              <span style={{ color: 'var(--primary-cyan)', fontFamily: 'var(--font-mono)', animation: 'neonFlicker 6s infinite' }}>&gt;&nbsp;</span>
              <span>{displayText}</span>
              <span style={{ animation: 'blink 1s infinite', color: 'var(--primary-cyan)', marginLeft: '2px' }}>|</span>
            </div>

            <p style={{ ...entrance(360), color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: '600px' }}>
              Pre-final year B.Tech student in Computer Science & Engineering (AI/ML) at <strong>NIST, Berhampur</strong>. Crafting virtual environments, real-time 3D physics simulations, and generative AI systems with cutting-edge tech like Unity, Unreal Engine, and ComfyUI.
            </p>

            <div style={{ ...entrance(440), display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
              <a href={`mailto:${personalInfo.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', background: 'rgba(255,255,255,0.04)', padding: '0.4rem 0.9rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-glass)', fontSize: '0.88rem', transition: 'all 0.2s ease' }}>
                <Mail size={14} style={{ color: 'var(--primary-cyan)' }} />{personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', background: 'rgba(255,255,255,0.04)', padding: '0.4rem 0.9rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-glass)', fontSize: '0.88rem' }}>
                <Phone size={14} style={{ color: 'var(--primary-purple)' }} />{personalInfo.phone}
              </a>
            </div>

            <div style={{ ...entrance(560), display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <a href="#projects" className="btn btn-primary" style={{ animation: mounted ? 'pulse-ring 3s 1.5s infinite' : 'none' }}>
                <span>View My Projects</span>
                <ArrowRight size={18} />
              </a>
              <button onClick={onOpenResume} className="btn btn-secondary">
                <FileText size={18} /><span>Resume / CV</span>
              </button>
              <div style={{ display: 'flex', gap: '0.75rem', marginLeft: '0.5rem' }}>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ width: '44px', height: '44px', padding: 0 }} aria-label="GitHub">
                  <Github size={20} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ width: '44px', height: '44px', padding: 0 }} aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* ── Right Column — Floating Tech Card ── */}
          <div style={{ ...entrance(300, 'left'), display: 'flex', justifyContent: 'center' }}>
            <div
              className="glass-card gradient-border float-anim"
              style={{ width: '100%', maxWidth: '420px', padding: '2rem', background: 'linear-gradient(145deg, rgba(15,23,42,0.9), rgba(10,15,29,0.95))', border: '1px solid var(--border-glow)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['#ef4444', '#f59e0b', '#10b981'].map(c => (
                    <span key={c} style={{ width: '12px', height: '12px', borderRadius: '50%', background: c }} />
                  ))}
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-dim)' }}>developer_stack.config</span>
              </div>

              {[
                { Icon: Gamepad2, label: 'AR/VR & 3D Simulations', sub: 'Unity, Unreal Engine, HDRP, XR', color: 'var(--primary-cyan)', border: 'rgba(0,240,255,0.15)', delay: '0s' },
                { Icon: BrainCircuit, label: 'AI / ML & GenAI', sub: 'LLMs, Deep Learning, ComfyUI', color: 'var(--primary-purple)', border: 'rgba(168,85,247,0.15)', delay: '0.1s' },
                { Icon: Box, label: 'Industry Recognized', sub: 'Recommended by Aereo.io & SIH 2025', color: 'var(--accent-emerald)', border: 'rgba(16,185,129,0.15)', delay: '0.2s' },
              ].map(({ Icon, label, sub, color, border, delay }, i) => (
                <div
                  key={label}
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-md)', border: `1px solid ${border}`, marginBottom: i < 2 ? '0.85rem' : 0, transition: 'transform 0.25s ease, border-color 0.25s ease', cursor: 'default', animationDelay: delay }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.borderColor = color + '55'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.borderColor = border; }}
                >
                  <div style={{ padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: color + '1a', color }}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>{label}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{sub}</div>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-glass)', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                <span style={{ animation: 'neonFlicker 7s infinite' }}>STATUS: ACTIVE</span>
                <span style={{ color: 'var(--primary-cyan)' }}>NIST BERHAMPUR</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
