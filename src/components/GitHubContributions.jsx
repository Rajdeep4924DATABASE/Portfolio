import React, { useState } from 'react';
import { Github, GitCommitHorizontal, GitBranch, Star, Users, ExternalLink, RefreshCw } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useAnimations';

const GitHubContributions = () => {
  const user = personalInfo.githubUsername;
  const [imgError, setImgError] = useState({ chart: false, stats: false, streak: false });
  const [refreshKey, setRefreshKey] = useState(0);
  const [headRef, headVisible] = useScrollReveal();
  const [chartRef, chartVisible] = useScrollReveal();
  const [statsRef, statsVisible] = useScrollReveal();

  const handleRefresh = () => setRefreshKey(k => k + 1);

  // Color-matched to portfolio cyan theme
  const chartUrl    = `https://ghchart.rshah.org/00f0ff/${user}?v=${refreshKey}`;
  const statsUrl    = `https://github-readme-stats.vercel.app/api?username=${user}&show_icons=true&theme=transparent&title_color=00f0ff&icon_color=a855f7&text_color=94a3b8&border_color=1e293b&bg_color=060911&ring_color=00f0ff&hide_border=false&v=${refreshKey}`;
  const streakUrl   = `https://streak-stats.demolab.com/?user=${user}&theme=transparent&ring=00f0ff&fire=a855f7&currStreakLabel=00f0ff&sideLabels=94a3b8&border=1e293b&background=060911&v=${refreshKey}`;
  const topLangUrl  = `https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&layout=compact&theme=transparent&title_color=00f0ff&text_color=94a3b8&border_color=1e293b&bg_color=060911&hide_border=false&v=${refreshKey}`;

  return (
    <section id="github" style={{ padding: '5rem 0' }}>
      <div className="section-container">

        {/* Section Header */}
        <div ref={headRef} className={`reveal ${headVisible ? 'visible' : ''}`} style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-badge">
            <Github size={14} />
            <span>Open Source Activity</span>
          </div>
          <h2 className="section-title">GitHub <span className="gradient-text">Contributions</span></h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A live snapshot of coding activity, commit streaks, repository stats, and top languages from GitHub.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '1.25rem' }}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ padding: '0.55rem 1.35rem', fontSize: '0.9rem' }}
            >
              <Github size={17} />
              <span>View GitHub Profile</span>
              <ExternalLink size={15} />
            </a>
            <button
              onClick={handleRefresh}
              className="btn btn-secondary"
              style={{ padding: '0.55rem 1rem', fontSize: '0.88rem' }}
              title="Refresh stats"
            >
              <RefreshCw size={16} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Contribution Calendar Heatmap */}
        <div ref={chartRef} className={`glass-card scan-overlay reveal ${chartVisible ? 'visible' : ''}`} style={{ marginBottom: '2rem', padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <GitCommitHorizontal size={20} style={{ color: 'var(--primary-cyan)' }} />
            <h3 style={{ fontWeight: '700', fontSize: '1.15rem' }}>Contribution Calendar</h3>
            <span style={{ marginLeft: 'auto', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', background: 'rgba(0,240,255,0.08)', padding: '0.2rem 0.65rem', borderRadius: 'var(--radius-full)', border: '1px solid rgba(0,240,255,0.2)' }}>
              @{user}
            </span>
          </div>

          {!imgError.chart ? (
            <div style={{ overflowX: 'auto', padding: '0.5rem 0' }}>
              <img
                src={chartUrl}
                alt={`${user} GitHub contribution chart`}
                onError={() => setImgError(p => ({ ...p, chart: true }))}
                style={{
                  width: '100%',
                  minWidth: '720px',
                  height: 'auto',
                  borderRadius: 'var(--radius-sm)',
                  filter: 'drop-shadow(0 0 12px rgba(0,240,255,0.15))',
                  display: 'block',
                }}
              />
            </div>
          ) : (
            <FallbackContributionGrid />
          )}

          {/* Legend */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '1rem', fontSize: '0.78rem', color: 'var(--text-dim)' }}>
            <span>Less</span>
            {['rgba(0,240,255,0.1)', 'rgba(0,240,255,0.3)', 'rgba(0,240,255,0.55)', 'rgba(0,240,255,0.8)', '#00f0ff'].map((c, i) => (
              <span key={i} style={{ width: '13px', height: '13px', borderRadius: '3px', background: c, display: 'inline-block' }} />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Stats Row: GitHub Stats + Streak */}
        <div ref={statsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem', marginBottom: '1.75rem' }}>

          {/* GitHub Stats Card */}
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <Star size={18} style={{ color: '#f59e0b' }} />
              <h3 style={{ fontWeight: '700', fontSize: '1.1rem' }}>Repository Stats</h3>
            </div>
            {!imgError.stats ? (
              <img
                src={statsUrl}
                alt="GitHub stats"
                onError={() => setImgError(p => ({ ...p, stats: true }))}
                style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-sm)' }}
              />
            ) : (
              <StatsFallback />
            )}
          </div>

          {/* Streak Stats */}
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <GitBranch size={18} style={{ color: 'var(--primary-purple)' }} />
              <h3 style={{ fontWeight: '700', fontSize: '1.1rem' }}>Commit Streak</h3>
            </div>
            {!imgError.streak ? (
              <img
                src={streakUrl}
                alt="GitHub streak"
                onError={() => setImgError(p => ({ ...p, streak: true }))}
                style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-sm)' }}
              />
            ) : (
              <StreakFallback />
            )}
          </div>
        </div>

        {/* Top Languages */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1.25rem' }}>
            <Users size={18} style={{ color: 'var(--accent-emerald)' }} />
            <h3 style={{ fontWeight: '700', fontSize: '1.1rem' }}>Most Used Languages</h3>
          </div>
          <img
            src={topLangUrl}
            alt="Top languages"
            style={{ width: '100%', maxWidth: '450px', height: 'auto', borderRadius: 'var(--radius-sm)' }}
          />
        </div>

      </div>
    </section>
  );
};

/* ── Fallback: animated contribution grid if the API is offline ── */
const FallbackContributionGrid = () => {
  const weeks = 52;
  const days = 7;
  const levels = [0, 0, 0, 1, 1, 2, 2, 3, 4];
  const colors = ['rgba(255,255,255,0.05)', 'rgba(0,240,255,0.15)', 'rgba(0,240,255,0.35)', 'rgba(0,240,255,0.65)', '#00f0ff'];

  return (
    <div style={{ overflowX: 'auto', padding: '0.5rem 0' }}>
      <div style={{ display: 'flex', gap: '3px', minWidth: '720px' }}>
        {Array.from({ length: weeks }).map((_, w) => (
          <div key={w} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {Array.from({ length: days }).map((_, d) => {
              const level = levels[Math.floor(Math.random() * levels.length)];
              return (
                <div
                  key={d}
                  style={{
                    width: '13px',
                    height: '13px',
                    borderRadius: '3px',
                    background: colors[level],
                    transition: 'background 0.2s ease',
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginTop: '0.75rem', fontFamily: 'var(--font-mono)' }}>
        ⚠ Live chart unavailable — showing demo grid. Update githubUsername in portfolioData.js.
      </p>
    </div>
  );
};

const StatsFallback = () => (
  <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-md)' }}>
    GitHub stats unavailable. Check your username in portfolioData.js.
  </div>
);

const StreakFallback = () => (
  <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-md)' }}>
    Streak data unavailable. Check your username in portfolioData.js.
  </div>
);

export default GitHubContributions;
