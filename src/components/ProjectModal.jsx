import React from 'react';
import { X, CheckCircle2, Award, Sparkles, Terminal, Gamepad2, Cpu, Eye } from 'lucide-react';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close Project Modal">
          <X size={20} />
        </button>

        {/* Modal Visual Banner */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.15) 0%, rgba(168, 85, 247, 0.15) 100%)',
          padding: '2.5rem 2rem',
          borderBottom: '1px solid var(--border-glass)',
          position: 'relative'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--primary-cyan)', background: 'rgba(0, 0, 0, 0.4)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)' }}>
              {project.category}
            </span>
            {project.badge && (
              <span style={{ fontSize: '0.8rem', color: '#f59e0b', background: 'rgba(245, 158, 11, 0.2)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontWeight: '600' }}>
                🏆 {project.badge}
              </span>
            )}
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem' }}>{project.title}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem' }}>{project.highlight}</p>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '2rem' }}>
          
          {/* Interactive Simulation Frame Mockup */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.6)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-glow)',
            padding: '1.5rem',
            marginBottom: '2rem',
            fontFamily: 'var(--font-mono)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-cyan)', fontSize: '0.85rem' }}>
                <Terminal size={16} />
                <span>3D SIMULATION ENGINE TELEMETRY</span>
              </div>
              <span style={{ color: 'var(--accent-emerald)', fontSize: '0.78rem' }}>● LIVE VIEWPORT</span>
            </div>

            <div style={{ textAlign: 'center', padding: '2rem 1rem', background: 'radial-gradient(circle, rgba(0,240,255,0.08) 0%, transparent 70%)', borderRadius: 'var(--radius-sm)' }}>
              {project.demoType === 'vr-sim' && (
                <div>
                  <Gamepad2 size={48} style={{ color: 'var(--primary-cyan)', marginBottom: '1rem' }} />
                  <div style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-main)' }}>VR Driving Simulator Telemetry</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Speed: 120 km/h | FPS: 90Hz Stereo | Physics Engine: Active</div>
                </div>
              )}

              {project.demoType === 'drone-sim' && (
                <div>
                  <Cpu size={48} style={{ color: 'var(--primary-purple)', marginBottom: '1rem' }} />
                  <div style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-main)' }}>Aereo.io 3D Drone Flight Dynamics</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Altitude: 150m | Pitch/Roll Aerodynamics: Active | Camera Stream: 4K</div>
                </div>
              )}

              {project.demoType === 'psychiatrist-vr' && (
                <div>
                  <Eye size={48} style={{ color: 'var(--accent-emerald)', marginBottom: '1rem' }} />
                  <div style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-main)' }}>AI Psychiatrist Avatar & Environment</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Speech Synthesizer: Connected | VR Spatial Audio: Active</div>
                </div>
              )}

              {project.demoType === 'genai' && (
                <div>
                  <Sparkles size={48} style={{ color: 'var(--primary-cyan)', marginBottom: '1rem' }} />
                  <div style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-main)' }}>ComfyUI Custom Node Graph Execution</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Model: SDXL + IP-Adapter | VRAM Optimization: Active</div>
                </div>
              )}

              {project.demoType === 'travel-app' && (
                <div>
                  <Terminal size={48} style={{ color: 'var(--accent-amber)', marginBottom: '1rem' }} />
                  <div style={{ fontWeight: '700', fontSize: '1.1rem', color: 'var(--text-main)' }}>Smart India Hackathon 2025 Mobile/Web App</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Itinerary Recommendation Engine | Responsive Interface</div>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.75rem' }}>Overview</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.75rem' }}>
            {project.description}
          </p>

          {/* Key Features */}
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Key Architectural Highlights</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '2rem' }}>
            {project.features.map((feature, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: 'rgba(255, 255, 255, 0.03)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--primary-cyan)', flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{feature}</span>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.75rem' }}>Technologies Used</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {project.tech.map((t) => (
              <span key={t} style={{ padding: '0.4rem 0.85rem', borderRadius: 'var(--radius-full)', background: 'rgba(168, 85, 247, 0.12)', border: '1px solid rgba(168, 85, 247, 0.3)', color: 'var(--primary-purple)', fontSize: '0.85rem', fontWeight: '600' }}>
                {t}
              </span>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
