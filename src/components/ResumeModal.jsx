import React from 'react';
import { X, Download, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '900px', height: '90vh', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justify: 'space-between',
          padding: '1.25rem 1.75rem',
          borderBottom: '1px solid var(--border-glass)',
          background: 'rgba(15, 23, 42, 0.95)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <FileText style={{ color: 'var(--primary-cyan)' }} />
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800' }}>Rajdeep Kumar - Resume</h3>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>B.Tech CSE (AI/ML) | NIST Berhampur</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginRight: '2.5rem' }}>
            <a
              href={personalInfo.resumePath}
              download="Rajdeep_Kumar_Resume.pdf"
              className="btn btn-primary"
              style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
            >
              <Download size={16} />
              <span>Download PDF</span>
            </a>

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
              title="Open in new tab"
            >
              <ExternalLink size={16} />
            </a>
          </div>

          <button className="modal-close-btn" onClick={onClose} aria-label="Close Resume Modal">
            <X size={20} />
          </button>
        </div>

        {/* PDF Viewer Body */}
        <div style={{ flexGrow: 1, background: '#1e293b', position: 'relative' }}>
          <iframe
            src={personalInfo.resumePath}
            title="Rajdeep Kumar Resume PDF"
            style={{ width: '100%', height: '100%', border: 'none' }}
          >
            <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-main)' }}>
              <p>Your browser doesn't support PDF preview.</p>
              <a href={personalInfo.resumePath} download className="btn btn-primary" style={{ marginTop: '1rem' }}>
                Download PDF Directly
              </a>
            </div>
          </iframe>
        </div>

      </div>
    </div>
  );
};

export default ResumeModal;
