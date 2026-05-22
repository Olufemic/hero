import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Navbar() {
  const navRef = useRef(null);
  const [activeItem, setActiveItem] = useState('Device');
  const [isOpen, setIsOpen] = useState(false);

  const toggleRef = useRef(null);
  const dotsRef = useRef([]);
  const textRef = useRef(null);
  const overlayRef = useRef(null);
  const menuItemsRef = useRef([]);

  const navItems = ['Device', 'Real Stories', 'Science', 'Plans', 'Reach Us'];

  // Initial Entrance Animation
  useEffect(() => {
    gsap.fromTo(navRef.current, 
      { y: -40, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  // Menu Toggle Animation (Dot Grid to X Morph)
  useEffect(() => {
    const tl = gsap.timeline();
    
    if (isOpen) {
      // Morph 2x2 dots into an X
      // Dot 0 (top-left) moves to center and stretches
      tl.to(dotsRef.current[0], { x: 3, y: 3, scaleX: 3, rotate: 45, backgroundColor: '#000000', duration: 0.4, ease: "power3.inOut" }, 0)
      // Dot 3 (bottom-right) hides or merges
        .to(dotsRef.current[3], { x: -3, y: -3, scaleX: 3, rotate: 45, backgroundColor: '#000000', duration: 0.4, ease: "power3.inOut", opacity: 0 }, 0)
      // Dot 1 (top-right) moves to center and stretches opposite
        .to(dotsRef.current[1], { x: -3, y: 3, scaleX: 3, rotate: -45, backgroundColor: '#000000', duration: 0.4, ease: "power3.inOut" }, 0)
      // Dot 2 (bottom-left) hides
        .to(dotsRef.current[2], { x: 3, y: -3, scaleX: 3, rotate: -45, backgroundColor: '#000000', duration: 0.4, ease: "power3.inOut", opacity: 0 }, 0)
        
        // Change text to CLOSE
        .to(textRef.current, { opacity: 0, y: -10, duration: 0.2 }, 0)
        .add(() => { if(textRef.current) textRef.current.innerText = "CLOSE" }, 0.2)
        .to(textRef.current, { opacity: 1, y: 0, duration: 0.2 }, 0.2)
        
        // Show Fullscreen Overlay
        .to(overlayRef.current, { autoAlpha: 1, duration: 0.6, ease: "power3.out" }, 0)
        
        // Stagger list items in
        .fromTo(menuItemsRef.current, 
          { y: 60, opacity: 0, rotateX: 15 },
          { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
          0.2
        );
    } else {
      // Morph toggle back to 2x2 grid
      tl.to(dotsRef.current, { x: 0, y: 0, scaleX: 1, rotate: 0, opacity: 1, backgroundColor: 'rgba(0,0,0,0.7)', duration: 0.4, ease: "power3.inOut" }, 0)
        
        // Change text back to MENU
        .to(textRef.current, { opacity: 0, y: 10, duration: 0.2 }, 0)
        .add(() => { if(textRef.current) textRef.current.innerText = "MENU" }, 0.2)
        .to(textRef.current, { opacity: 1, y: 0, duration: 0.2 }, 0.2)

        // Hide list items
        .to(menuItemsRef.current, { y: 30, opacity: 0, duration: 0.3, stagger: -0.05, ease: "power2.in" }, 0)
        
        // Hide Overlay
        .to(overlayRef.current, { autoAlpha: 0, duration: 0.5, ease: "power3.inOut" }, 0.2);
    }
  }, [isOpen]);

  const handleMenuClick = (item) => {
    setActiveItem(item);
    if (isOpen) setIsOpen(false);
  };

  return (
    <>
      {/* FULLSCREEN MOBILE OVERLAY */}
      <div 
        ref={overlayRef}
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-3xl invisible opacity-0 flex flex-col items-center justify-center pointer-events-auto"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 pointer-events-none"></div>
        <ul className="flex flex-col items-center gap-6 relative z-10">
          {navItems.map((item, i) => (
            <li 
              key={item} 
              ref={el => menuItemsRef.current[i] = el}
              className="opacity-0 translate-y-10"
            >
              <button 
                onClick={() => handleMenuClick(item)}
                className={`text-5xl md:text-7xl font-semibold tracking-tighter transition-all duration-500 hover:scale-110 hover:tracking-wide ${
                  activeItem === item ? 'text-white' : 'text-white/30 hover:text-white'
                }`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 px-4 pointer-events-none">
        <nav 
          ref={navRef}
          className="pointer-events-auto flex items-center justify-between px-3 py-2 w-full max-w-5xl transition-all"
        >
          {/* Left Side Logo */}
          <div className="flex-shrink-0 cursor-pointer pl-3 flex items-center group">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform transition-transform duration-300 group-hover:rotate-90">
              <path d="M8 0H24C28.4183 0 32 3.58172 32 8V24C32 28.4183 28.4183 32 24 32H0V8C0 3.58172 3.58172 0 8 0Z" fill="black"/>
              <path d="M12 10L20 16L12 22V10Z" fill="white"/>
            </svg>
            <span className="ml-3 text-black font-bold tracking-[0.2em] text-xs uppercase opacity-90 group-hover:opacity-100 transition-opacity">Pureflow</span>
          </div>

          {/* Center Menu (Desktop) */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button 
                key={item} 
                onClick={() => setActiveItem(item)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeItem === item 
                    ? 'bg-black/5 text-black shadow-[0_2px_10px_rgba(0,0,0,0.05)]' 
                    : 'text-black/60 hover:bg-black/5 hover:text-black'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right Section (CTA + Custom Toggle) */}
          <div className="flex items-center gap-3 pr-1">
            <button className="hidden sm:flex group items-center gap-2.5 bg-black/5 hover:bg-black/10 backdrop-blur-md border border-black/10 transition-all duration-300 rounded-full px-6 py-2.5 text-black text-sm font-medium hover:scale-105 hover:shadow-[0_0_20px_rgba(0,0,0,0.05)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Reserve
            </button>

            {/* EXPANDABLE PILL + DOT GRID TOGGLE (Mobile & Tablet) */}
            <button 
              ref={toggleRef}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative flex items-center gap-3 px-4 h-11 rounded-full bg-black/5 border border-black/10 hover:bg-black/10 transition-all duration-500 backdrop-blur-md group overflow-hidden"
            >
              <span ref={textRef} className="text-black text-[10px] font-bold tracking-[0.2em] uppercase origin-center inline-block">
                Menu
              </span>
              
              {/* 2x2 Dot Grid Icon */}
              <div className="relative w-3.5 h-3.5 grid grid-cols-2 grid-rows-2 gap-[2px]">
                <div ref={el => dotsRef.current[0] = el} className="bg-black/70 rounded-full w-full h-full origin-center"></div>
                <div ref={el => dotsRef.current[1] = el} className="bg-black/70 rounded-full w-full h-full origin-center"></div>
                <div ref={el => dotsRef.current[2] = el} className="bg-black/70 rounded-full w-full h-full origin-center"></div>
                <div ref={el => dotsRef.current[3] = el} className="bg-black/70 rounded-full w-full h-full origin-center"></div>
              </div>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
