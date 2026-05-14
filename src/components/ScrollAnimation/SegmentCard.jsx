import React, { forwardRef } from 'react';

// Inline styles for features that Tailwind can't express easily
const cardStyles = `
  @keyframes borderPulse {
    0%, 100% { opacity: 0.6; }
    50%       { opacity: 1; }
  }
`;

export const SegmentCard = forwardRef(({ title, stats, id, style, index }, ref) => {
  // Split stat string into individual chips ("6 kW peak · 26 Nm · BLDC hub motor" → [...])
  const statChips = stats ? stats.split(' · ') : [];

  // Zero-padded index label  e.g. "01", "02"
  const idxLabel = index !== undefined ? String(index + 1).padStart(2, '0') : '—';

  return (
    <>
      <style>{cardStyles}</style>
      <div
        ref={ref}
        id={`card-${id}`}
        className="absolute pointer-events-none opacity-0"
        style={{
          ...style,
          willChange: 'transform, opacity',
          transform: 'scale(0.88)',
          width: 'clamp(260px, 22vw, 340px)',
        }}
      >
        {/* ── Outer gradient border container ── */}
        <div
          style={{
            padding: '1px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(178,255,89,0.55) 0%, rgba(255,255,255,0.08) 50%, rgba(178,255,89,0.15) 100%)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.45), 0 0 0 0.5px rgba(178,255,89,0.2)',
            animation: 'borderPulse 3s ease-in-out infinite',
          }}
        >
          {/* ── Inner glass card ── */}
          <div
            style={{
              borderRadius: '15px',
              background: 'linear-gradient(145deg, rgba(10,10,10,0.88) 0%, rgba(20,20,20,0.75) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              padding: '20px 22px 20px 22px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* ── Ather green glow strip (left edge) ── */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '12%',
                bottom: '12%',
                width: '3px',
                borderRadius: '0 3px 3px 0',
                background: 'linear-gradient(180deg, #B2FF59 0%, #69F000 100%)',
                boxShadow: '0 0 12px 2px rgba(178,255,89,0.6)',
              }}
            />

            {/* ── Corner index badge ── */}
            <div
              style={{
                position: 'absolute',
                top: '16px',
                right: '18px',
                fontFamily: 'inherit',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: 'rgba(178,255,89,0.7)',
              }}
            >
              {idxLabel}
            </div>

            {/* ── Top section: label chip ── */}
            <div style={{ marginBottom: '10px', paddingLeft: '14px' }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#B2FF59',
                  background: 'rgba(178,255,89,0.1)',
                  border: '1px solid rgba(178,255,89,0.25)',
                  borderRadius: '100px',
                  padding: '3px 10px',
                }}
              >
                Ather 450 Apex
              </span>
            </div>

            {/* ── Title ── */}
            <h3
              style={{
                paddingLeft: '14px',
                margin: '0 0 14px 0',
                fontSize: 'clamp(18px, 1.5vw, 22px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#FFFFFF',
                lineHeight: 1.15,
              }}
            >
              {title}
            </h3>

            {/* ── Divider ── */}
            <div
              style={{
                height: '1px',
                background: 'linear-gradient(90deg, rgba(178,255,89,0.4) 0%, rgba(255,255,255,0.06) 100%)',
                marginBottom: '14px',
                marginLeft: '14px',
              }}
            />

            {/* ── Stat chips ── */}
            <div
              style={{
                paddingLeft: '14px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              {statChips.map((chip, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    color: i === 0 ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
                    background: i === 0
                      ? 'rgba(178,255,89,0.12)'
                      : 'rgba(255,255,255,0.06)',
                    border: i === 0
                      ? '1px solid rgba(178,255,89,0.3)'
                      : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '6px',
                    padding: '5px 10px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {chip}
                </div>
              ))}
            </div>

            {/* ── Subtle noise texture overlay ── */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '15px',
                background: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
                pointerEvents: 'none',
                opacity: 0.4,
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
});

SegmentCard.displayName = 'SegmentCard';
