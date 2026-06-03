import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const textRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Use refs to store position to avoid React re-renders
  const mouseRef = useRef({ x: 0, y: 0 });
  const dotPosRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });
  
  // Refs for tracking states mathematically in the RAF loop
  const clickedRef = useRef(false);
  const hoveredRef = useRef(false);
  const ringScaleRef = useRef(1.0);
  const ringBgAlphaRef = useRef(0.01);
  const ringBorderAlphaRef = useRef(0.3);
  const ringGlowRef = useRef(0);

  useEffect(() => {
    // Detect mobile to disable custom cursor completely
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    if (isMobile) return;

    setIsVisible(true);
    document.documentElement.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseDown = () => {
      clickedRef.current = true;
    };

    const handleMouseUp = () => {
      clickedRef.current = false;
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], .magnetic-target');
      if (target) {
        hoveredRef.current = true;
        const text = target.getAttribute('data-cursor-text') || '';
        if (textRef.current) {
          textRef.current.textContent = text;
        }
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, [role="button"], .magnetic-target');
      if (target) {
        hoveredRef.current = false;
        if (textRef.current) {
          textRef.current.textContent = '';
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    let lastHovered = false;
    let lastClicked = false;
    let animationFrameId;

    const animate = () => {
      // Snap-action linear interpolation (lerp) factors
      const speedDot = 0.42; // ultra-snappy feedback
      const speedRing = 0.15; // smooth trailing ring

      dotPosRef.current.x += (mouseRef.current.x - dotPosRef.current.x) * speedDot;
      dotPosRef.current.y += (mouseRef.current.y - dotPosRef.current.y) * speedDot;

      ringPosRef.current.x += (mouseRef.current.x - ringPosRef.current.x) * speedRing;
      ringPosRef.current.y += (mouseRef.current.y - ringPosRef.current.y) * speedRing;

      // Mathematical interpolation of visual scale to avoid layout repaints
      const targetScale = hoveredRef.current 
        ? (clickedRef.current ? 1.6 : 2.2) 
        : (clickedRef.current ? 0.7 : 1.0);
      
      ringScaleRef.current += (targetScale - ringScaleRef.current) * 0.2;

      // Only toggle DOM class names on hover/click state change boundaries to bypass repaint costs
      if (hoveredRef.current !== lastHovered) {
        lastHovered = hoveredRef.current;
        if (ringRef.current) {
          if (lastHovered) {
            ringRef.current.classList.add('is-hovered');
          } else {
            ringRef.current.classList.remove('is-hovered');
          }
        }
      }

      if (clickedRef.current !== lastClicked) {
        lastClicked = clickedRef.current;
        if (ringRef.current) {
          if (lastClicked) {
            ringRef.current.classList.add('is-clicked');
          } else {
            ringRef.current.classList.remove('is-clicked');
          }
        }
      }

      // Update positions using high-speed hardware-accelerated GPU translate3d and scale properties
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPosRef.current.x}px, ${dotPosRef.current.y}px, 0) translate3d(-50%, -50%, 0) scale(${clickedRef.current ? 0.6 : 1})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0) translate3d(-50%, -50%, 0) scale(${ringScaleRef.current})`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Central Snappy Core Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-indigo-400 rounded-full pointer-events-none z-[9999] mix-blend-screen will-change-transform"
      />
      {/* Outer Fluid Lag Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] flex items-center justify-center text-[9px] font-mono font-bold uppercase tracking-wider text-white mix-blend-screen will-change-transform custom-cursor-ring"
        style={{
          width: '28px',
          height: '28px',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          background: 'rgba(255, 255, 255, 0.01)',
        }}
      >
        <span 
          ref={textRef} 
          className="text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] pointer-events-none select-none px-1"
        />
      </div>
    </>
  );
}
