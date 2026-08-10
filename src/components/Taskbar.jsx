import React, { useState, useEffect } from 'react';

const Taskbar = ({ windows, focusedId, onToggleMinimize, onToggleStart }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="taskbar">
      {/* Start Button */}
      <button className="start-button" id="start-btn" onClick={onToggleStart}>
        <div className="start-orb">
          <span style={{ fontSize: '13px', color: 'white' }}>⊞</span>
        </div>
        <span style={{ fontStyle: 'italic', fontWeight: 'bold', fontSize: '14px', letterSpacing: '0.5px', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>start</span>
      </button>

      {/* Divider */}
      <div style={{ width: '1px', height: '70%', background: 'rgba(255,255,255,0.15)', margin: '0 4px', flexShrink: 0 }} />

      {/* Taskbar Items */}
      <div style={{ flex: 1, display: 'flex', gap: '3px', padding: '0 6px', overflowX: 'auto', alignItems: 'center' }}>
        {windows.map(win => (
          <div
            key={win.id}
            className={`taskbar-item ${focusedId === win.id ? 'active' : ''}`}
            onClick={() => onToggleMinimize(win.id)}
          >
            <span style={{ fontSize: '12px', flexShrink: 0 }}>{win.icon}</span>
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{win.title}</span>
          </div>
        ))}
      </div>

      {/* System Tray */}
      <div className="system-tray">
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span style={{ opacity: 0.8, fontSize: '14px' }}>📶</span>
          <span style={{ opacity: 0.8, fontSize: '14px' }}>🔊</span>
        </div>
        <div style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '10px', lineHeight: 1.3, textAlign: 'center' }}>
          <div style={{ fontSize: '11px', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div style={{ fontSize: '9px', opacity: 0.8, whiteSpace: 'nowrap' }}>
            {time.toLocaleDateString([], { month: 'short', day: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;
