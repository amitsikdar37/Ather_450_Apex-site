import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { useFrameLoader } from './components/ScrollAnimation/useFrameLoader';
import { Loader } from './components/ScrollAnimation/Loader';
import { ScrollAnimation } from './components/ScrollAnimation/ScrollAnimation';

function App() {
  const [preloaderComplete, setPreloaderComplete] = useState(false);
  const { progress, isLoaded, frames } = useFrameLoader();
  const heroRef = useRef(null);
  const colorImgRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!preloaderComplete) {
        // Hide elements immediately before the browser paints them
        gsap.set(".hero-animate", { opacity: 0, y: 40 });
      } else {
        // Animate them in once preloader completes
        gsap.to(".hero-animate", {
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.08, 
          ease: "power3.out",
          overwrite: true
        });
      }
    }, heroRef);
    return () => ctx.revert();
  }, [preloaderComplete]);

  const handleColorChange = (filter) => {
    if (colorImgRef.current) {
      colorImgRef.current.style.filter = filter;
    }
  };

  return (
    <div className="bg-canvas-white min-h-screen">
      {!preloaderComplete && (
        <Loader 
          progress={progress} 
          isLoaded={isLoaded} 
          onComplete={() => setPreloaderComplete(true)} 
        />
      )}
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative w-full h-screen flex flex-col overflow-hidden bg-white">

        {/* ── Nav ── */}
        <nav className="relative w-full px-10 py-2 flex justify-between items-center z-30 hero-animate">
          {/* Logo */}
          <div className="flex items-center">
            <img
              src="/ather-vector-logo_logoshape.com/ather-vector-logo_logoshape.com.svg"
              alt="Ather Energy"
              className="h-24 w-auto object-contain"
            />
          </div>

          {/* Links */}
          <div className="hidden md:flex gap-10 text-[12px] font-medium text-[#444]">
            <a href="#" className="hover:text-black transition-colors">Home</a>
            <a href="#" className="hover:text-black transition-colors">Shop</a>
            <a href="#" className="hover:text-black transition-colors">About Us</a>
            <a href="#" className="hover:text-black transition-colors">Offers</a>
            <a href="#" className="hover:text-black transition-colors">Contact</a>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-5">
            {/* Search */}
            <button aria-label="Search" className="text-[#333] hover:text-black transition-colors">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>
            {/* Cart */}
            <button aria-label="Cart" className="text-[#333] hover:text-black transition-colors">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
              </svg>
            </button>
          </div>
        </nav>

        {/* ── Hero Stage: ghost text + bike ── */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">

          {/* Ghost watermark — sits at mid-height, slightly above center */}
          <span
            className="hero-animate select-none whitespace-nowrap font-extrabold text-[13vw] leading-none text-[#111]/[0.07] tracking-tighter absolute"
            style={{ top: '42%', transform: 'translateY(-50%)' }}
          >
            Ather 450 Apex
          </span>

          {/* Ground radial shadow */}
          <div
            className="absolute z-10"
            style={{
              bottom: '18%',
              width: '55%',
              height: '40px',
              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.13) 0%, transparent 75%)',
              filter: 'blur(6px)',
            }}
          />

          {/* Scooter — the star */}
          <img
            src="/apexpicremovedbackground.jpeg"
            alt="Ather 450 Apex electric scooter"
            className="hero-animate relative z-20"
            style={{
              width: 'min(72vw, 680px)',
              objectFit: 'contain',
              filter: 'drop-shadow(0 28px 48px rgba(0,0,0,0.10))',
              marginTop: '2vh',
            }}
          />
        </div>

        {/* ── Bottom Bar ── */}
        <div className="absolute bottom-0 left-0 right-0 px-10 pb-10 flex flex-row justify-between items-end z-30">
          {/* Left: description + CTA */}
          <div className="hero-animate flex flex-col gap-4 max-w-xs">
            <p className="text-[13px] leading-relaxed text-[#555]">
              Discover the new generation of electric performance —<br />
              efficient, powerful, and razor-sharp.
            </p>
            <button className="self-start flex items-center gap-3 bg-[#111] text-white text-[13px] font-semibold px-6 py-3 rounded-full hover:bg-[#333] transition-colors duration-300">
              Discover Now
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </button>
          </div>

          {/* Right: tagline */}
          <div className="hero-animate hidden md:block text-right">
            <p className="text-[11px] uppercase tracking-wide-custom font-bold text-[#999]">
              Bike Of Scooters.
            </p>
          </div>
        </div>

        {/* ── Scroll Indicator ── */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hero-animate z-30">
          <div className="w-px h-10 bg-gradient-to-b from-[#999] to-transparent animate-pulse" />
          <span className="text-[10px] uppercase tracking-wide-custom text-[#aaa]">Scroll</span>
        </div>

      </section>

      {/* Frame Sequence Scroll Animation */}
      <ScrollAnimation frames={frames} isLoaded={isLoaded} />

      {/* Performance Specs Strip */}
      <section className="w-full bg-[#0D0D0D] text-canvas-white py-24 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <div className="text-4xl md:text-6xl font-bold tracking-tight-custom mb-2">3.3s</div>
            <div className="text-canvas-light-grey text-sm uppercase tracking-wide-custom">0–40 km/h</div>
          </div>
          <div>
            <div className="text-4xl md:text-6xl font-bold tracking-tight-custom mb-2">100</div>
            <div className="text-canvas-light-grey text-sm uppercase tracking-wide-custom">km/h Top Speed</div>
          </div>
          <div>
            <div className="text-4xl md:text-6xl font-bold tracking-tight-custom mb-2">146</div>
            <div className="text-canvas-light-grey text-sm uppercase tracking-wide-custom">km Range</div>
          </div>
          <div>
            <div className="text-4xl md:text-6xl font-bold tracking-tight-custom mb-2">IP67</div>
            <div className="text-canvas-light-grey text-sm uppercase tracking-wide-custom">Rating</div>
          </div>
        </div>
      </section>

      {/* Color Configurator */}
      <section className="w-full bg-canvas-offwhite py-32 px-8 flex flex-col items-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight-custom mb-16">Choose your edge.</h2>
        
        <div className="relative w-full max-w-4xl flex justify-center mb-16">
          <img 
            ref={colorImgRef}
            src="/apexpicremovedbackground.jpeg" 
            alt="Color variant"
            className="w-full md:w-[80%] transition-all duration-700 ease-custom-ease"
          />
        </div>

        <div className="flex gap-6">
          <button 
            onClick={() => handleColorChange('hue-rotate(220deg) saturate(1.5)')}
            className="w-12 h-12 rounded-full bg-cosmic-blue border-4 border-canvas-white shadow-lg transform hover:scale-110 transition-transform"
            aria-label="Cosmic Blue"
          ></button>
          <button 
            onClick={() => handleColorChange('grayscale(100%) brightness(0.2)')}
            className="w-12 h-12 rounded-full bg-black border-4 border-canvas-white shadow-lg transform hover:scale-110 transition-transform"
            aria-label="Space Black"
          ></button>
          <button 
            onClick={() => handleColorChange('grayscale(100%) opacity(0.8)')}
            className="w-12 h-12 rounded-full bg-gray-400 border-4 border-canvas-white shadow-lg transform hover:scale-110 transition-transform"
            aria-label="Nardo Grey"
          ></button>
          <button 
            onClick={() => handleColorChange('brightness(1.5) grayscale(100%)')}
            className="w-12 h-12 rounded-full bg-white border-4 border-canvas-grey/20 shadow-lg transform hover:scale-110 transition-transform"
            aria-label="Salt Lake White"
          ></button>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="w-full bg-canvas-dark text-canvas-white py-32 px-8 relative overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute inset-0 z-0 flex justify-center items-center opacity-[0.08] pointer-events-none">
          <img src="/apexpicremovedbackground.jpeg" alt="Background watermark" className="w-[150%] max-w-none" />
        </div>
        
        <div className="z-10">
          <h2 className="text-5xl md:text-8xl font-bold tracking-tight-custom mb-10">Book a Test Ride.</h2>
          <button className="bg-ather-green text-canvas-dark px-10 py-5 rounded-full text-lg font-bold hover:bg-white transition-colors duration-300 transform hover:scale-105">
            Experience Warp+
          </button>
        </div>
        
        <div className="absolute bottom-8 w-full flex justify-between px-8 text-xs text-canvas-light-grey uppercase tracking-wide-custom z-10">
          <span>© 2026 Ather Energy</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-canvas-white">Privacy</a>
            <a href="#" className="hover:text-canvas-white">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
