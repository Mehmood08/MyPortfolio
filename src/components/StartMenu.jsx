import React from 'react';

const StartMenu = ({ apps, onOpenApp, onClose }) => {
  return (
    <div className="start-menu">
      {/* Header */}
      <div className="start-menu-header">
        <div style={{
          width: 48, height: 48,
          background: 'white', borderRadius: '4px',
          overflow: 'hidden', border: '2px solid rgba(255,255,255,0.4)',
          flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <img
            src="/profile.jpg"
            alt="Profile"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://ui-avatars.com/api/?name=Mehmood+Shah&background=245edc&color=fff&size=96`;
            }}
          />
        </div>
        <div>
          <div style={{ color: 'white', fontWeight: 'bold', fontSize: '14px', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>Mehmood Shah</div>
          <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '11px' }}>Full Stack Developer</div>
        </div>
      </div>

      {/* Body */}
      <div className="start-menu-body">
        {/* Left: Apps */}
        <div className="start-menu-left">
          <div className="start-menu-section-title">Portfolio Apps</div>
          {apps.map(app => (
            <div
              key={app.id}
              className="start-menu-item"
              onClick={() => { onOpenApp(app); onClose(); }}
            >
              <span style={{ fontSize: '18px' }}>{app.icon}</span>
              <span style={{ fontWeight: '600' }}>{app.title}</span>
            </div>
          ))}
          <div className="start-menu-divider" />
          <div className="start-menu-section-title">Connect With Me</div>
          <a href="https://github.com/Mehmood08" target="_blank" rel="noreferrer" className="start-menu-item">
            <span style={{ fontSize: '18px' }}>🐙</span>
            <span>GitHub — Mehmood08</span>
          </a>
          <a href="https://linkedin.com/in/mehmood-shah-2152a7303" target="_blank" rel="noreferrer" className="start-menu-item">
            <span style={{ fontSize: '18px' }}>💼</span>
            <span>LinkedIn Profile</span>
          </a>
          <a href="mailto:meermehmood08@gmail.com" className="start-menu-item">
            <span style={{ fontSize: '18px' }}>📧</span>
            <span>Email Me</span>
          </a>
        </div>

        {/* Right: Quick Links */}
        <div className="start-menu-right">
          <div className="start-menu-section-title" style={{ fontSize: '9px' }}>Quick Links</div>
          {[
            { label: 'My Computer', icon: '💻', appId: 'my-computer' },
            { label: 'About Me', icon: '👤', appId: 'about' },
            { label: 'Projects', icon: '📂', appId: 'projects' },
            { label: 'Skills', icon: '⚡', appId: 'skills' },
            { label: 'Contact', icon: '📧', appId: 'contact' },
          ].map(link => (
            <div
              key={link.label}
              className="start-menu-item"
              style={{ fontSize: '11px', padding: '6px 12px' }}
              onClick={() => {
                const app = apps.find(a => a.id === link.appId);
                if (app) { onOpenApp(app); onClose(); }
              }}
            >
              <span style={{ fontSize: '14px' }}>{link.icon}</span>
              <span style={{ color: '#1a3a8a', fontWeight: 'bold', fontSize: '11px' }}>{link.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="start-menu-footer">
        <button className="start-footer-btn">
          <span>🔒</span> Log Off
        </button>
        <button className="start-footer-btn">
          <span>⏻</span> Shut Down
        </button>
      </div>
    </div>
  );
};

export default StartMenu;
