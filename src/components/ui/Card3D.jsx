import React, { useRef } from 'react';

export default function Card3D({ children, className = '' }) {
  const cardRef = useRef(null);
  const rectRef = useRef(null);

  const handleMouseEnter = () => {
    if (cardRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
      cardRef.current.style.transition = 'transform 0.15s ease-out';
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1.02, 1.02, 1.02)';
      const inner = cardRef.current.firstElementChild;
      if (inner) {
        inner.style.transition = 'transform 0.15s ease-out';
        inner.style.transform = 'translateZ(15px)';
      }
    }
  };

  const handleMouseMove = (e) => {
    if (!rectRef.current || !cardRef.current) return;
    const rect = rectRef.current;
    
    // Width and height of card
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coords relative to the card's top-left corner
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Convert coordinates to ranges of [-0.5, 0.5]
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    // Set rotational intensities (max 12 degrees tilt)
    const rotateX = -yPct * 12;
    const rotateY = xPct * 12;
    
    // Use requestAnimationFrame for silky smooth performance
    requestAnimationFrame(() => {
      if (cardRef.current) {
        // A very tiny transition duration smooths out mouse polling jitters beautifully
        cardRef.current.style.transition = 'transform 0.08s ease-out';
        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        const inner = cardRef.current.firstElementChild;
        if (inner) {
          inner.style.transition = 'transform 0.08s ease-out';
          inner.style.transform = 'translateZ(15px)';
        }
      }
    });
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      rectRef.current = null;
      cardRef.current.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
      cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      const inner = cardRef.current.firstElementChild;
      if (inner) {
        inner.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        inner.style.transform = 'translateZ(0px)';
      }
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`preserve-3d ${className}`}
      style={{
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        willChange: 'transform',
      }}
    >
      <div 
        className="h-full w-full"
        style={{
          transform: 'translateZ(0px)',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
