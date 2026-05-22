import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AOS from 'aos';
import 'aos/dist/aos.css';
import image1 from '../assets/image-1.png';
import image2 from '../assets/image-2.png';

export default function PremiumHero() {
  const topImageRef = useRef(null);
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const buttonsRef = useRef(null);
  
  // Mask state
  const maskObj = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 500,
    alpha: 1, // 1 = fully opaque top layer, 0 = transparent hole
    size: 200 // initial size, expands on hover
  }).current;

  // GSAP quickTo for smooth interpolation
  const xTo = useRef(null);
  const yTo = useRef(null);
  const alphaTo = useRef(null);
  const sizeTo = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 1200, once: true, easing: 'ease-out-cubic' });
    
    const tl = gsap.timeline();
    
    tl.fromTo(eyebrowRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );
    
    tl.fromTo(headingRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    );
    
    tl.fromTo(buttonsRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
      "-=0.8"
    );
  }, []);

  useEffect(() => {
    // Initialize quickTo functions
    xTo.current = gsap.quickTo(maskObj, 'x', { duration: 0.6, ease: 'power3.out' });
    yTo.current = gsap.quickTo(maskObj, 'y', { duration: 0.6, ease: 'power3.out' });
    
    // Alpha and Size need standard tweens for hover on/off to allow different durations
    // but quickTo is fine if we just want dynamic targets. We'll use gsap.to for them to have more control over enter/leave durations.
    
    const updateMask = () => {
      if (topImageRef.current) {
        const { x, y, alpha, size } = maskObj;
        // Calculate mid alpha for smoother feathering
        const midAlpha = alpha + (1 - alpha) * 0.4;
        const outerAlpha = alpha + (1 - alpha) * 0.8;
        
        topImageRef.current.style.webkitMaskImage = `radial-gradient(circle ${size}px at ${x}px ${y}px, rgba(0,0,0,${alpha}) 0%, rgba(0,0,0,${midAlpha}) 30%, rgba(0,0,0,${outerAlpha}) 60%, rgba(0,0,0,1) 100%)`;
        topImageRef.current.style.maskImage = `radial-gradient(circle ${size}px at ${x}px ${y}px, rgba(0,0,0,${alpha}) 0%, rgba(0,0,0,${midAlpha}) 30%, rgba(0,0,0,${outerAlpha}) 60%, rgba(0,0,0,1) 100%)`;
      }
    };

    gsap.ticker.add(updateMask);

    return () => {
      gsap.ticker.remove(updateMask);
    };
  }, []);

  const handleMouseMove = (e) => {
    // We only update position if not hovering, or we update constantly
    xTo.current(e.clientX);
    yTo.current(e.clientY);
  };

  const handleMouseEnter = () => {
    // Reveal the hole
    gsap.to(maskObj, {
      alpha: 0,
      size: 450,
      duration: 0.8,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  const handleMouseLeave = () => {
    // Smooth cinematic dissolve back to original
    gsap.to(maskObj, {
      alpha: 1,
      size: 200,
      duration: 1.5,
      ease: 'power3.inOut',
      overwrite: 'auto'
    });
  };

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen bg-white overflow-hidden flex items-center justify-center cursor-default"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background Glows for Holographic Atmosphere */}
      <div data-aos="fade-up" className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="w-[70vw] h-[70vh] rounded-full bg-cyan-200/30 mix-blend-multiply blur-[120px] animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute w-[40vw] h-[40vh] rounded-full bg-blue-400/20 mix-blend-multiply blur-[100px] animate-pulse" style={{ animationDuration: '6s' }}></div>
      </div>

      {/* BOTTOM LAYER: Image 2 (Unmasked) */}
      <img 
        data-aos="fade-up"
        data-aos-delay="100"
        src={image2} 
        alt="Bottom Layer"
        className="absolute inset-0 w-full h-full object-cover object-center md:object-contain pointer-events-none z-10"
      />

      {/* TOP LAYER: Image 1 (Masked) */}
      <img 
        data-aos="fade-up"
        data-aos-delay="200"
        ref={topImageRef}
        src={image1} 
        alt="Top Layer"
        className="absolute inset-0 w-full h-full object-cover object-center md:object-contain pointer-events-none z-20"
        style={{
          // Initialize mask to be fully opaque so image-1 is fully visible by default
          WebkitMaskImage: `radial-gradient(circle 200px at 50% 50%, black 0%, black 100%)`,
          maskImage: `radial-gradient(circle 200px at 50% 50%, black 0%, black 100%)`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat'
        }}
      />

      {/* TEXT OVERLAY */}
      <div className="absolute bottom-16 md:bottom-24 left-8 md:left-16 z-30 flex flex-col gap-4 pointer-events-none">
        <span 
          ref={eyebrowRef}
          className="text-gray-500 font-bold uppercase tracking-[0.2em] text-xs md:text-sm opacity-0"
        >
          PUREFLOW ONE
        </span>
        <h1 
          ref={headingRef}
          className="text-black text-4xl md:text-4xl lg:text-[2rem] font-medium tracking-tight leading-[1.1] max-w-2xl opacity-0 -mt-1"
        >
          Clean Air, Clear<br />Mind. Anywhere.
        </h1>
        
        <div ref={buttonsRef} className="flex items-center gap-6 mt-4 opacity-0 pointer-events-auto">
          <button className="bg-[#0f172a] hover:bg-black text-white px-8 py-3 rounded-full font-medium transition-colors cursor-pointer">
            Discover
          </button>
          <button className="flex items-center gap-2 text-gray-500 hover:text-black font-medium transition-colors group cursor-pointer">
            <svg className="w-3 h-3 fill-current transition-transform group-hover:translate-x-1" viewBox="0 0 24 24">
              <path d="M5 3l14 9-14 9V3z" />
            </svg>
            View Specs
          </button>
        </div>
      </div>
    </section>
  );
}
