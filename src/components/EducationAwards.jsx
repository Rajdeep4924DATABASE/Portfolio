import React from 'react';
import { GraduationCap, Award, Trophy, Languages, Compass } from 'lucide-react';
import { education, awards, languages, interests } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useAnimations';

const EducationAwards = () => {
  const [headRef, headVisible] = useScrollReveal();
  const [eduRef, eduVisible] = useScrollReveal();
  const [awardRef, awardVisible] = useScrollReveal();
  const [extrasRef, extrasVisible] = useScrollReveal();

  return (
    <section id="education" style={{ padding: '5rem 0' }}>
      <div className="section-container">

        {/* Header */}
        <div ref={headRef} className={`reveal ${headVisible ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-badge"><Trophy size={14} /><span>Trajectory & Milestones</span></div>
          <h2 className="section-title">Education & <span className="gradient-text">Recognitions</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Academic history, hackathon achievements, industry endorsements, and personal language capabilities.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginBottom: '4rem' }}>

          {/* Education */}
          <div ref={eduRef} className={`reveal-left ${eduVisible ? 'visible' : ''}`}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <GraduationCap style={{ color: 'var(--primary-cyan)' }} />
              <span>Education</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className={`glass-card reveal ${eduVisible ? 'visible' : ''}`}
                  style={{ transitionDelay: `${idx * 120}ms`, position: 'relative' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{edu.degree}</h4>
                    <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--primary-cyan)', background: 'rgba(0,240,255,0.1)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)' }}>
                      {edu.status}
                    </span>
                  </div>
                  <div style={{ fontWeight: '600', color: 'var(--primary-purple)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>{edu.institution}</div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Awards */}
          <div ref={awardRef} className={`reveal-right ${awardVisible ? 'visible' : ''}`}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Award style={{ color: 'var(--primary-purple)' }} />
              <span>Awards & Endorsements</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {awards.map((award, idx) => (
                <div
                  key={idx}
                  className={`glass-card reveal ${awardVisible ? 'visible' : ''}`}
                  style={{ transitionDelay: `${idx * 150}ms`, borderLeft: '4px solid var(--primary-cyan)' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <Trophy size={18} style={{ color: '#f59e0b' }} />
                    <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{award.title}</h4>
                  </div>
                  <div style={{ fontWeight: '600', color: 'var(--primary-cyan)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    Issued by: {award.issuer}
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{award.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Languages & Interests */}
        <div ref={extrasRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div className={`glass-card reveal-left ${extrasVisible ? 'visible' : ''}`}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Languages style={{ color: 'var(--accent-emerald)' }} /><span>Languages Spoken</span>
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {languages.map((lang, i) => (
                <span
                  key={lang}
                  className={`reveal-scale ${extrasVisible ? 'visible' : ''} delay-${(i + 1) * 100}`}
                  style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: '600' }}
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          <div className={`glass-card reveal-right ${extrasVisible ? 'visible' : ''}`}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Compass style={{ color: 'var(--primary-purple)' }} /><span>Personal Passions</span>
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {interests.map((item, i) => (
                <span
                  key={item}
                  className={`reveal-scale ${extrasVisible ? 'visible' : ''} delay-${(i + 1) * 100}`}
                  style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.25)', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: '600' }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default EducationAwards;
