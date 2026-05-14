import React, { forwardRef, useEffect } from 'react';

export const FrameCanvas = forwardRef((props, ref) => {
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [ref]);

  return (
    <canvas
      ref={ref}
      className="absolute top-0 left-0"
      style={{ width: '100vw', height: '100vh', display: 'block' }}
    />
  );
});

FrameCanvas.displayName = 'FrameCanvas';
