import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export const Loader = ({ progress, isLoaded, onComplete }) => {
  const containerRef = useRef(null);
  const bikeRef = useRef(null);
  const textRef = useRef(null);
  const progressRef = useRef(null);
  const [hasStartedExit, setHasStartedExit] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline();

    // Phase 1: Bike slides in from right
    tl.fromTo(bikeRef.current,
      { x: '100vw', opacity: 0, scale: 0.8 },
      { x: '0', opacity: 1, scale: 1, duration: 1.5, ease: 'power3.out' }
    );

    // Fade in text
    tl.fromTo(textRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    );
  }, []);

  // Watch for isLoaded to trigger exit
  useEffect(() => {
    if (isLoaded && !hasStartedExit) {
      setHasStartedExit(true);
      
      const tl = gsap.timeline({
        onComplete: onComplete // Notify parent to unmount
      });

      // Pause briefly at center before exit
      tl.to({}, { duration: 0.5 });

      // Phase 3: Cinematic fade out / reveal
      tl.to(bikeRef.current, {
        opacity: 0,
        scale: 1.2,
        duration: 0.8,
        ease: 'power3.inOut'
      });

      tl.to(textRef.current, {
        opacity: 0,
        x: -50,
        duration: 0.5,
        ease: 'power2.in'
      }, '-=1');

      tl.to(containerRef.current, {
        backgroundColor: 'transparent',
        duration: 0.8,
        ease: 'none'
      }, '-=0.5');
    }
  }, [isLoaded, hasStartedExit, onComplete]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: '#070707',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        pointerEvents: hasStartedExit ? 'none' : 'auto',
      }}
    >
      {/* ── Background Text ── */}
      <div style={{
        position: 'absolute',
        fontSize: '20vw',
        fontWeight: 900,
        color: 'rgba(255,255,255,0.03)',
        whiteSpace: 'nowrap',
        zIndex: 0,
        userSelect: 'none',
      }}>
        ATHER APEX
      </div>

      {/* ── Scooter Image ── */}
      <div ref={bikeRef} style={{ position: 'relative', zIndex: 2, width: '60vw', maxWidth: '800px' }}>
        <img
          src="/apexpicremovedbackground.jpeg"
          alt="Ather 450 Apex"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
        {/* Glow behind bike */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80%',
          height: '60%',
          background: 'radial-gradient(circle, rgba(178,255,89,0.15) 0%, transparent 70%)',
          zIndex: -1,
        }} />
      </div>

      {/* ── Text Section ── */}
      <div ref={textRef} style={{ marginTop: '40px', textAlign: 'center', zIndex: 3 }}>
        <h1 style={{
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '0.4em',
          color: '#B2FF59',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}>
          Experience the Peak
        </h1>
        
        {/* Progress Bar */}
        <div style={{
          width: '200px',
          height: '2px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '4px',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <div
            style={{
              height: '100%',
              background: '#B2FF59',
              width: `${progress}%`,
              transition: 'width 0.2s ease-out',
              boxShadow: '0 0 10px rgba(178,255,89,0.5)',
            }}
          />
        </div>
        
        <div style={{
          marginTop: '12px',
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '0.1em',
          color: 'rgba(255,255,255,0.3)',
        }}>
          {Math.round(progress)}% LOADED
        </div>
      </div>
    </div>
  );
};
