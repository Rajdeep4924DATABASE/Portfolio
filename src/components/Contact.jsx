import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Github, Linkedin, MessageSquare } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Contact = ({ onOpenResume }) => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedText, setCopiedText] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <section id="contact" style={{ padding: '5rem 0' }}>
      <div className="section-container">
        
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-badge">
            <MessageSquare size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">Let's Build <span className="gradient-text">Together</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Interested in AR/VR simulations, 3D graphics, or AI models? Send a message or reach out directly.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
          
          {/* Direct Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(0, 240, 255, 0.1)', color: 'var(--primary-cyan)', flexShrink: 0 }}>
                  <Mail size={24} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Email Address</div>
                  <div style={{ fontWeight: '700', fontSize: '1.05rem', wordBreak: 'break-all' }}>{personalInfo.email}</div>
                </div>
                <button
                  onClick={() => copyToClipboard(personalInfo.email, 'email')}
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)' }}
                  title="Copy Email"
                >
                  {copiedText === 'email' ? <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)' }} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(168, 85, 247, 0.1)', color: 'var(--primary-purple)', flexShrink: 0 }}>
                  <Phone size={24} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Phone Number</div>
                  <div style={{ fontWeight: '700', fontSize: '1.05rem' }}>{personalInfo.phone}</div>
                </div>
                <button
                  onClick={() => copyToClipboard(personalInfo.phone, 'phone')}
                  className="btn btn-secondary"
                  style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)' }}
                  title="Copy Phone"
                >
                  {copiedText === 'phone' ? <CheckCircle2 size={18} style={{ color: 'var(--accent-emerald)' }} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-emerald)', flexShrink: 0 }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Location / Campus</div>
                  <div style={{ fontWeight: '700', fontSize: '1.05rem' }}>NIST, Berhampur, Odisha, India</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '1.25rem' }}>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', textDecoration: 'none', fontWeight: '600' }}>
                <Github size={20} style={{ color: 'var(--primary-cyan)' }} />
                <span>GitHub</span>
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', textDecoration: 'none', fontWeight: '600' }}>
                <Linkedin size={20} style={{ color: 'var(--primary-purple)' }} />
                <span>LinkedIn</span>
              </a>
            </div>

          </div>

          {/* Interactive Form */}
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '800', marginBottom: '1.5rem' }}>Send a Direct Message</h3>

            {submitted ? (
              <div style={{ padding: '2rem', textAlign: 'center', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                <CheckCircle2 size={48} style={{ color: 'var(--accent-emerald)', margin: '0 auto 1rem' }} />
                <h4 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>Message Dispatched!</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Thank you for reaching out, Rajdeep will respond to your email shorty.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. John Doe"
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', background: 'rgba(0, 0, 0, 0.4)', border: '1px solid var(--border-glass)', color: 'var(--text-main)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="e.g. john@example.com"
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', background: 'rgba(0, 0, 0, 0.4)', border: '1px solid var(--border-glass)', color: 'var(--text-main)', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Message</label>
                  <textarea
                    required
                    rows="4"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your project details or opportunity here..."
                    style={{ width: '100%', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', background: 'rgba(0, 0, 0, 0.4)', border: '1px solid var(--border-glass)', color: 'var(--text-main)', outline: 'none', resize: 'vertical' }}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <span>Send Message</span>
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
