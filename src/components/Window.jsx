import React, { useState, useRef, useEffect } from 'react';

const Window = ({ 
  window, 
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
    if (window.maximized) return;
    onFocus(window.id);
    setIsDragging(true);
    const rect = windowRef.current.getBoundingClientRect();
    offset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const x = e.clientX - offset.current.x;
      const y = e.clientY - offset.current.y;
      updatePosition(window.id, x, y);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, window.id, updatePosition]);

  if (window.minimized) return null;

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const isActuallyMaximized = window.maximized || isMobile;

  const style = isActuallyMaximized 
    ? { 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 'var(--taskbar-height)', 
        width: '100%', 
        height: 'calc(100% - var(--taskbar-height))', 
        zIndex: window.zIndex, 
        borderRadius: 0,
        border: 'none'
      }
    : { 
        top: window.y, 
        left: window.x, 
        width: window.width, 
        height: window.height, 
        zIndex: window.zIndex 
      };

  return (
    <div 
      ref={windowRef}
      className={`window ${active ? 'active' : ''}`}
      style={style}
      onClick={() => onFocus(window.id)}
    >
      <div className="titlebar" onMouseDown={startDrag}>
        <div className="title-text">{window.title}</div>
        <div className="window-controls">
          <div className="control-btn btn-min" onClick={(e) => { e.stopPropagation(); onMinimize(window.id); }}>_</div>
          <div className="control-btn btn-max" onClick={(e) => { e.stopPropagation(); onMaximize(window.id); }}>□</div>
          <div className="control-btn btn-close" onClick={(e) => { e.stopPropagation(); onClose(window.id); }}>✕</div>
        </div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  );
};

export default Window;
