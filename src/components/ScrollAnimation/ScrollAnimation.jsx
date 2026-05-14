import React, { useRef, useLayoutEffect, useCallback } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { FrameCanvas } from './FrameCanvas';
import { SegmentCard } from './SegmentCard';
import { segments, getTotalFrames } from '../../data/segments';

gsap.registerPlugin(ScrollTrigger);

export const ScrollAnimation = ({ frames, isLoaded }) => {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const cardRefs = useRef([]);
  const dotRefs = useRef([]);          // segment progress dots
  const segLabelRef = useRef(null);        // active segment name bottom bar
  const frameCounterRef = useRef(null);        // frame counter
  const progressBarRef = useRef(null);        // thin top progress bar

  const totalFrames = getTotalFrames();
  const totalScrollHeight = (totalFrames / 100) * 600;

  // ── Draw helper: object-fit CONTAIN, centered, high quality ──────────────
  const drawContained = useCallback((img) => {
    const canvas = canvasRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const cw = canvas.width;
    const ch = canvas.height;
    const imgW = img.naturalWidth || img.width;
    const imgH = img.naturalHeight || img.height;
    if (!imgW || !imgH) return;

    const scaleW = (cw * 0.65) / imgW;
    const scaleH = (ch * 0.65) / imgH;
    const scale = Math.min(scaleW, scaleH);

    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const dx = (cw - drawW) / 2;
    const dy = (ch - drawH) / 2;

    ctx.clearRect(0, 0, cw, ch);

    // Create rounded rect path helper
    const radius = 32;
    const createRoundedPath = () => {
      ctx.beginPath();
      ctx.moveTo(dx + radius, dy);
      ctx.lineTo(dx + drawW - radius, dy);
      ctx.quadraticCurveTo(dx + drawW, dy, dx + drawW, dy + radius);
      ctx.lineTo(dx + drawW, dy + drawH - radius);
      ctx.quadraticCurveTo(dx + drawW, dy + drawH, dx + drawW - radius, dy + drawH);
      ctx.lineTo(dx + radius, dy + drawH);
      ctx.quadraticCurveTo(dx, dy + drawH, dx, dy + drawH - radius);
      ctx.lineTo(dx, dy + radius);
      ctx.quadraticCurveTo(dx, dy, dx + radius, dy);
      ctx.closePath();
    };

    // Draw Shadow
    ctx.save();
    createRoundedPath();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
    ctx.shadowBlur = 50;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 25;
    ctx.fillStyle = '#070707'; // Match background
    ctx.fill();
    ctx.restore();

    // Draw Image with Clipping
    ctx.save();
    createRoundedPath();
    ctx.clip();
    ctx.drawImage(img, dx, dy, drawW, drawH);
    ctx.restore();
  }, []);

  // ── Main animation setup ─────────────────────────────────────────────────
  useLayoutEffect(() => {
    if (!isLoaded) return;

    const init = () => {
      if (frames[segments[0].id]?.[1]) drawContained(frames[segments[0].id][1]);

      const isMobile = window.innerWidth < 768;
      let currentActiveCard = -1;
      let rAF_ID = null;

      const drawFrame = (frameIndex, scrollProgress) => {
        const segmentIndex = Math.min(Math.floor(frameIndex / 240), 4);
        const localFrame = (frameIndex % 240) + 1;
        const segId = segments[segmentIndex].id;

        if (frames[segId]?.[localFrame]) {
          if (rAF_ID) cancelAnimationFrame(rAF_ID);
          rAF_ID = requestAnimationFrame(() => drawContained(frames[segId][localFrame]));
        }

        // ── Update HUD elements ──────────────────────────────────────────
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${scrollProgress * 100}%`;
        }
        if (frameCounterRef.current) {
          frameCounterRef.current.textContent =
            `${String(frameIndex + 1).padStart(4, '0')} / ${String(totalFrames).padStart(4, '0')}`;
        }

        // ── Card & segment dot logic ─────────────────────────────────────
        const activeSegmentForCard = localFrame >= 48 ? segmentIndex : -1;

        // Update progress dots
        dotRefs.current.forEach((dot, i) => {
          if (!dot) return;
          const isActive = i === segmentIndex;
          gsap.to(dot, {
            backgroundColor: isActive ? '#B2FF59' : 'rgba(255,255,255,0.2)',
            height: isActive ? '28px' : '6px',
            duration: 0.4,
            ease: 'power2.out',
          });
        });

        // Update bottom segment label
        if (segLabelRef.current) {
          const newLabel = segments[segmentIndex]?.title ?? '';
          if (segLabelRef.current.dataset.label !== newLabel) {
            segLabelRef.current.dataset.label = newLabel;
            gsap.fromTo(segLabelRef.current,
              { opacity: 0, y: 6 },
              { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' });
            segLabelRef.current.textContent = newLabel;
          }
        }

        if (activeSegmentForCard !== currentActiveCard) {
          if (currentActiveCard !== -1 && cardRefs.current[currentActiveCard]) {
            gsap.to(cardRefs.current[currentActiveCard], {
              scale: 0.88, opacity: 0, y: 12, duration: 0.3, ease: 'power2.in',
            });
          }
          if (activeSegmentForCard !== -1 && cardRefs.current[activeSegmentForCard]) {
            gsap.fromTo(cardRefs.current[activeSegmentForCard],
              { scale: 0.92, opacity: 0, y: 16 },
              { scale: 1, opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', overwrite: true });
          }
          currentActiveCard = activeSegmentForCard;
        }
      };

      const ctxSt = gsap.context(() => {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${totalScrollHeight}`,
          pin: stickyRef.current,
          pinSpacing: true,
          scrub: isMobile ? 0.8 : 1.2,
          onUpdate: (self) => {
            const frameIndex = Math.floor(self.progress * (totalFrames - 1));
            drawFrame(frameIndex, self.progress);
          },
        });
      }, containerRef);

      return () => {
        ctxSt.revert();
        if (rAF_ID) cancelAnimationFrame(rAF_ID);
      };
    };

    const rafId = requestAnimationFrame(init);
    return () => cancelAnimationFrame(rafId);
  }, [isLoaded, totalFrames, totalScrollHeight, frames, drawContained]);

  const cardPositions = [
    { bottom: '18%', right: '15%' },
    { bottom: '15%', left: '15%' },
    { top: '18%', right: '15%' },
    { bottom: '22%', left: '15%' },
    { top: '18%', left: '15%' },
  ];

  const DARK_BG = '#070707';

  // ── Rendering ───────────────────────────────────────────────────────────
  return (
      <div ref={containerRef} style={{ height: `${totalScrollHeight}px` }}>
        <div
          ref={stickyRef}
          style={{ height: '100vh', width: '100%', position: 'relative', overflow: 'hidden', background: DARK_BG }}
        >
        {/* ── 1. Thin green top progress bar ─────────────────────────── */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
          background: 'rgba(255,255,255,0.06)', zIndex: 30,
        }}>
          <div ref={progressBarRef} style={{
            height: '100%', width: '0%',
            background: 'linear-gradient(90deg, #B2FF59, #69F000)',
            boxShadow: '0 0 10px rgba(178,255,89,0.7)',
            transition: 'width 0.05s linear',
          }} />
        </div>

        {/* ── 2. Top HUD bar ─────────────────────────────────────────── */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          zIndex: 25, padding: '18px 32px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'linear-gradient(180deg, rgba(7,7,7,0.9) 0%, transparent 100%)',
        }}>
          {/* Left: section identity */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: '#B2FF59', boxShadow: '0 0 8px rgba(178,255,89,0.8)',
            }} />
            <span style={{
              fontSize: '10px', fontWeight: 700, letterSpacing: '0.22em',
              color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase',
            }}>
              Technical Deep Dive
            </span>
          </div>
          {/* Right: frame counter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em',
              color: 'rgba(178,255,89,0.6)', fontVariantNumeric: 'tabular-nums',
            }}>
              FRAME
            </span>
            <span ref={frameCounterRef} style={{
              fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em',
              color: 'rgba(255,255,255,0.35)', fontVariantNumeric: 'tabular-nums',
              fontFamily: 'monospace',
            }}>
              0001 / {String(totalFrames).padStart(4, '0')}
            </span>
          </div>
        </div>


        {/* ── 4. Canvas ───────────────────────────────────────────────── */}
        <FrameCanvas ref={canvasRef} />

        {/* ── 4. Edge vignette so canvas blends into dark background ──── */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none',
          background: `
            radial-gradient(ellipse 80% 80% at 50% 50%, transparent 55%, ${DARK_BG} 100%)
          `,
        }} />

        {/* ── 5. Corner bracket decorations ───────────────────────────── */}
        {[
          { top: '8%', left: '8%', borderTop: '1.5px solid', borderLeft: '1.5px solid' },
          { top: '8%', right: '8%', borderTop: '1.5px solid', borderRight: '1.5px solid' },
          { bottom: '8%', left: '8%', borderBottom: '1.5px solid', borderLeft: '1.5px solid' },
          { bottom: '8%', right: '8%', borderBottom: '1.5px solid', borderRight: '1.5px solid' },
        ].map((s, i) => (
          <div key={i} style={{
            position: 'absolute', width: '24px', height: '24px',
            borderColor: 'rgba(178,255,89,0.35)',
            zIndex: 20, pointerEvents: 'none',
            ...s,
          }} />
        ))}

        {/* ── 6. Right-side vertical segment progress tracker ─────────── */}
        <div style={{
          position: 'absolute', right: '28px', top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 25, display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '8px',
        }}>
          {segments.map((seg, i) => (
            <div
              key={seg.id}
              ref={(el) => (dotRefs.current[i] = el)}
              title={seg.title}
              style={{
                width: '3px',
                height: '6px',
                borderRadius: '3px',
                background: i === 0 ? '#B2FF59' : 'rgba(255,255,255,0.2)',
                transition: 'background 0.4s',
              }}
            />
          ))}
        </div>

        {/* ── 7. Left-side vertical label ─────────────────────────────── */}
        <div style={{
          position: 'absolute', left: '22px', top: '50%',
          transform: 'translateY(-50%) rotate(-90deg)',
          transformOrigin: 'center center',
          zIndex: 25, pointerEvents: 'none',
          fontSize: '9px', fontWeight: 700, letterSpacing: '0.22em',
          color: 'rgba(255,255,255,0.18)', textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}>
          Ather 450 Apex — 2026
        </div>

        {/* ── 8. Cards ────────────────────────────────────────────────── */}
        {segments.map((seg, index) => (
          <SegmentCard
            key={seg.id}
            id={seg.id}
            index={index}
            title={seg.title}
            stats={seg.stats}
            ref={(el) => (cardRefs.current[index] = el)}
            style={cardPositions[index]}
          />
        ))}

        {/* ── 9. Bottom HUD bar ───────────────────────────────────────── */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          zIndex: 25, padding: '16px 32px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          background: 'linear-gradient(0deg, rgba(7,7,7,0.92) 0%, transparent 100%)',
        }}>
          {/* Active segment name */}
          <div>
            <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.2em', color: '#B2FF59', marginBottom: '4px' }}>
              NOW EXPLORING
            </div>
            <div
              ref={segLabelRef}
              data-label={segments[0].title}
              style={{
                fontSize: '22px', fontWeight: 700, letterSpacing: '-0.03em',
                color: '#FFFFFF', lineHeight: 1,
              }}
            >
              {segments[0].title}
            </div>
          </div>

          {/* Scroll hint */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            fontSize: '9px', fontWeight: 600, letterSpacing: '0.18em',
            color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase',
          }}>
            <div style={{
              width: '1px', height: '28px',
              background: 'linear-gradient(180deg, transparent, rgba(178,255,89,0.5))',
            }} />
            Scroll to reveal
          </div>
        </div>

      </div>
    </div>
  );
};
