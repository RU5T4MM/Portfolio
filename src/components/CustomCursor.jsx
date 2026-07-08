import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Only enable on desktop
    const isMobile = () => /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 1024;
    
    if (isMobile()) {
      return;
    }

    setIsVisible(true);

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      
      // Animate the main solid dot with zero delay
      gsap.to(cursorDotRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.1,
        ease: 'power2.out'
      });

      // Animate the trailing ring with slight lag for smooth inertia
      gsap.to(cursorRingRef.current, {
        x: clientX,
        y: clientY,
        duration: 0.4,
        ease: 'power2.out'
      });
    };

    const onMouseEnterWindow = () => setIsVisible(true);
    const onMouseLeaveWindow = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseenter', onMouseEnterWindow);
    document.addEventListener('mouseleave', onMouseLeaveWindow);

    // Track interactive elements to scale up cursor
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.getAttribute('data-magnetic') !== null;

      if (isClickable) {
        setIsHovered(true);
        gsap.to(cursorRingRef.current, {
          scale: 2.2,
          backgroundColor: 'rgba(139, 92, 246, 0.15)',
          borderColor: 'rgba(139, 92, 246, 0.8)',
          borderWidth: '1px',
          boxShadow: '0 0 15px rgba(139, 92, 246, 0.5)',
          duration: 0.25
        });
        gsap.to(cursorDotRef.current, {
          scale: 0.5,
          backgroundColor: '#06b6d4',
          duration: 0.25
        });
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.getAttribute('data-magnetic') !== null;

      if (isClickable) {
        setIsHovered(false);
        gsap.to(cursorRingRef.current, {
          scale: 1,
          backgroundColor: 'transparent',
          borderColor: 'rgba(255, 255, 255, 0.4)',
          borderWidth: '1.5px',
          boxShadow: 'none',
          duration: 0.25
        });
        gsap.to(cursorDotRef.current, {
          scale: 1,
          backgroundColor: '#8b5cf6',
          duration: 0.25
        });
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnterWindow);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-8 h-8 -mt-4 -ml-4 border-[1.5px] border-white/40 rounded-full pointer-events-none z-9998 transform -translate-x-1/2 -translate-y-1/2"
      />
      {/* Inner Dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2.5 h-2.5 -mt-1.25 -ml-1.25 bg-violet-500 rounded-full pointer-events-none z-9999 transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_rgba(139,92,246,0.8)]"
      />
    </>
  );
};

export default CustomCursor;
