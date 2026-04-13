import React, { useState, useEffect } from 'react';

const Taskbar = ({ windows, focusedId, onToggleMinimize, onToggleStart }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="taskbar">
      <button className="start-button" onClick={onToggleStart}>
        <span style={{ fontSize: '20px' }}>📦</span>
        start
      </button>
      
      <div className="taskbar-items" style={{ flex: 1, display: 'flex', gap: '5px', padding: '0 10px' }}>
        {windows.map(win => (
          <div 
            key={win.id}
            className={`taskbar-item ${focusedId === win.id ? 'active' : ''}`}
            onClick={() => onToggleMinimize(win.id)}
            style={{
              padding: '0 10px',
              height: '30px',
              background: focusedId === win.id ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '3px',
              color: 'white',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              minWidth: '100px',
              maxWidth: '150px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}
          >
            {win.title}
          </div>
        ))}
      </div>

      <div className="system-tray" style={{ 
        padding: '0 15px', 
        color: 'white', 
        fontSize: '12px', 
        background: 'rgba(0,0,80,0.3)',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        <div>
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default Taskbar;
