import { useState, useCallback } from 'react';

const useWindows = () => {
  const [windows, setWindows] = useState([]);
  const [focusedId, setFocusedId] = useState(null);

  const openWindow = useCallback((app) => {
    setWindows((prev) => {
      const exists = prev.find((w) => w.id === app.id);
      const maxZ = prev.length > 0 ? Math.max(...prev.map(w => w.zIndex)) : 200;
      
      if (exists) {
        setFocusedId(app.id);
        return prev.map((w) => 
          w.id === app.id ? { ...w, minimized: false, zIndex: maxZ + 1 } : w
        );
      }
      
      const newWindow = {
        ...app,
        x: 50 + prev.length * 20,
        y: 50 + prev.length * 20,
        width: app.defaultWidth || 600,
        height: app.defaultHeight || 400,
        minimized: false,
        maximized: true,
        zIndex: maxZ + 1,
      };
      setFocusedId(app.id);
      return [...prev, newWindow];
    });
  }, []);

  const closeWindow = useCallback((id) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
    if (focusedId === id) setFocusedId(null);
  }, [focusedId]);

  const toggleMinimize = useCallback((id) => {
    setWindows((prev) => prev.map((w) => 
      w.id === id ? { ...w, minimized: !w.minimized } : w
    ));
    // If minimizing, focus the next window or null
    // If restoring, focus this window
  }, []);

  const toggleMaximize = useCallback((id) => {
    setWindows((prev) => prev.map((w) => 
      w.id === id ? { ...w, maximized: !w.maximized } : w
    ));
  }, []);

  const focusWindow = useCallback((id) => {
    setFocusedId(id);
    setWindows((prev) => {
      const maxZ = Math.max(...prev.map(w => w.zIndex), 200);
      return prev.map((w) => 
        w.id === id ? { ...w, zIndex: maxZ + 1 } : w
      );
    });
  }, []);

  const updatePosition = useCallback((id, x, y) => {
    setWindows((prev) => prev.map((w) => 
      w.id === id ? { ...w, x, y } : w
    ));
  }, []);

  return {
    windows,
    focusedId,
    openWindow,
    closeWindow,
    toggleMinimize,
    toggleMaximize,
    focusWindow,
    updatePosition,
  };
};

export default useWindows;
