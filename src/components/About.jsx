import React from 'react';
import { User, GraduationCap, Cpu, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal, useCountUp } from '../hooks/useAnimations';

/* Animated stat card */
const StatCard = ({ stat, delay }) => {
  const [ref, visible] = useScrollReveal();
  const raw = parseFloat(stat.value);
  const suffix = isNaN(raw) ? '' : stat.value.replace(String(raw), '');
  const count = useCountUp(isNaN(raw) ? 0 : raw, 1400, visible);

  return (
    <div
      ref={ref}
      className={`glass-card reveal ${visible ? 'visible' : ''} delay-${delay}`}
      style={{ textAlign: 'center', padding: '1.5rem 1rem' }}
    >
      <div style={{
        fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--font-mono)',
        background: 'var(--gradient-cyber)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        marginBottom: '0.25rem',
      }}>
        {isNaN(raw) ? stat.value : `${count}${suffix}`}
      </div>
      <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>
        {stat.label}
      </div>
    </div>
  );
};

const About = () => {
  const [headRef, headVisible] = useScrollReveal();
  const [leftRef, leftVisible] = useScrollReveal();
  const [rightRef, rightVisible] = useScrollReveal();

  return (
    <section id="about" style={{ padding: '5rem 0', position: 'relative' }}>
      <div className="section-container">

        {/* Header */}
        <div ref={headRef} className={`reveal ${headVisible ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-badge"><User size={14} /><span>Profile & Background</span></div>
          <h2 className="section-title">About <span className="gradient-text">Rajdeep</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A passionate engineer bridging the gap between Artificial Intelligence, Machine Learning, and immersive AR/VR spatial computing.
          </p>
        </div>

        {/* Stats — each card animates with count-up */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {personalInfo.stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 100 + 100} />
          ))}
        </div>

        {/* Detail Box */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'center' }}>
          <div ref={leftRef} className={`glass-card reveal-left ${leftVisible ? 'visible' : ''}`} style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Cpu style={{ color: 'var(--primary-cyan)' }} />
              <span>Engineering Mindset & VR Vision</span>
            </h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1.25rem' }}>{personalInfo.profile}</p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              Grounded in robust programming fundamentals (Python, C++, Java), I specialize in real-time physics engines, VR driving simulators, 3D drone environments, and AI-driven virtual interactions.
            </p>
          </div>

          <div ref={rightRef} className={`reveal-right ${rightVisible ? 'visible' : ''}`}>
            <div style={{ background: 'rgba(0,0,0,0.25)', padding: '1.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.25rem', color: 'var(--primary-cyan)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <GraduationCap size={20} /><span>Academic Institution</span>
              </h4>
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ fontWeight: '700', fontSize: '1.05rem' }}>{personalInfo.institution}</div>
                <div style={{ color: 'var(--primary-purple)', fontSize: '0.9rem', fontWeight: '600' }}>{personalInfo.subTitle}</div>
              </div>
              {[
                'Focused coursework in AI, ML & Spatial 3D',
                'Hands-on Unity, Unreal & ComfyUI laboratory practice',
                'Hackathon & industry collaboration experience',
              ].map((item, i) => (
                <div
                  key={i}
                  className={`reveal ${rightVisible ? 'visible' : ''} delay-${(i + 1) * 150}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}
                >
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
