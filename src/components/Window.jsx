import React, { useState, useRef, useEffect } from 'react';

const Window = ({
  window: win,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  active,
  children,
  updatePosition
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const offset = useRef({ x: 0, y: 0 });
  const windowRef = useRef(null);

  const startDrag = (e) => {
    if (win.maximized) return;
    onFocus(win.id);
    setIsDragging(true);
    const rect = windowRef.current.getBoundingClientRect();
    offset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      updatePosition(win.id, e.clientX - offset.current.x, e.clientY - offset.current.y);
    };
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, win.id, updatePosition]);

  if (win.minimized) return null;

  const isMobileView = typeof globalThis.window !== 'undefined' && globalThis.window.innerWidth < 768;
  const isActuallyMaximized = win.maximized || isMobileView;

  const style = isActuallyMaximized
    ? {
        top: 0, left: 0, right: 0,
        bottom: 'var(--taskbar-height)',
        width: '100%',
        height: 'calc(100% - var(--taskbar-height))',
        zIndex: win.zIndex,
        borderRadius: 0, border: 'none'
      }
    : {
        top: win.y, left: win.x,
        width: win.width, height: win.height,
        zIndex: win.zIndex
      };

  return (
    <div
      ref={windowRef}
      className={`window ${active ? 'active' : ''}`}
      style={style}
      onClick={() => onFocus(win.id)}
    >
      {/* Title Bar */}
      <div className="titlebar" onMouseDown={startDrag} onDoubleClick={() => onMaximize(win.id)}>
        <span className="title-icon">{win.icon}</span>
        <span className="title-text">{win.title}</span>
        <div className="window-controls">
          <div
            className="control-btn btn-min"
            title="Minimize"
            onClick={(e) => { e.stopPropagation(); onMinimize(win.id); }}
          >–</div>
          <div
            className="control-btn btn-max"
            title={win.maximized ? 'Restore' : 'Maximize'}
            onClick={(e) => { e.stopPropagation(); onMaximize(win.id); }}
          >{win.maximized ? '❐' : '□'}</div>
          <div
            className="control-btn btn-close"
            title="Close"
            onClick={(e) => { e.stopPropagation(); onClose(win.id); }}
          >✕</div>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="window-menubar">
        {['File', 'Edit', 'View', 'Favorites', 'Tools', 'Help'].map(m => (
          <div key={m} className="menu-item">{m}</div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="window-toolbar">
        <button className="toolbar-btn">◀ Back</button>
        <button className="toolbar-btn">▶ Forward</button>
        <button className="toolbar-btn">⬆ Up</button>
        <div style={{ width: 1, height: '70%', background: '#c0b8a8', margin: '0 2px' }} />
        <button className="toolbar-btn">🔍 Search</button>
        <button className="toolbar-btn">📁 Folders</button>
      </div>

      {/* Address Bar */}
      <div className="window-address-bar">
        <span style={{ fontSize: '11px', color: '#555', flexShrink: 0 }}>Address</span>
        <input
          readOnly
          className="address-input"
          value={`C:\\Mehmood Shah Portfolio\\${win.title}`}
        />
        <button style={{
          fontSize: '11px', padding: '1px 8px',
          border: '1px solid #7a9cbf', borderRadius: '2px',
          background: 'linear-gradient(180deg, #eaf1fc, #c8d8f0)',
          cursor: 'pointer', flexShrink: 0
        }}>Go</button>
      </div>

      {/* Content */}
      <div className="window-content">
        {children}
      </div>

      {/* Status Bar */}
      <div className="window-statusbar">
        <span className="statusbar-item">{win.title}</span>
        <span className="statusbar-item">Mehmood Shah Portfolio</span>
        <span style={{ marginLeft: 'auto', opacity: 0.6 }}>✅ Internet</span>
      </div>
    </div>
  );
};

export default Window;
