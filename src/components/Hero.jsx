import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Terminal, Shield, Cpu, Code } from 'lucide-react';
import { playUIFeedback } from '../utils/audio';

export default function Hero() {
  const canvasRef = useRef(null);
  const [activeMetric, setActiveMetric] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const particleCount = 30;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
        this.baseAlpha = Math.random() * 0.3 + 0.15;
        this.alpha = this.baseAlpha;
      }

      update(mouseX, mouseY) {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        // Mouse interaction: push away slightly
        if (mouseX && mouseY) {
          const dx = this.x - mouseX;
          const dy = this.y - mouseY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            const force = (120 - distance) / 120;
            this.x += (dx / distance) * force * 1.5;
            this.y += (dy / distance) * force * 1.5;
            this.alpha = Math.min(0.8, this.baseAlpha + force * 0.5);
          } else {
            this.alpha = Math.max(this.baseAlpha, this.alpha - 0.01);
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(165, 180, 252, ${this.alpha})`;
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let mouse = { x: null, y: null };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particles.forEach((particle) => {
        particle.update(mouse.x, mouse.y);
        particle.draw();
      });

      // Draw interactive connections inside a single batched CPU-saving path
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.08)';
      ctx.lineWidth = 0.5;
      
      const particleLen = particles.length;
      for (let i = 0; i < particleLen; i++) {
        const pi = particles[i];
        for (let j = i + 1; j < particleLen; j++) {
          const pj = particles[j];
          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          const distSq = dx * dx + dy * dy; // Use squared distance to avoid Math.sqrt calls entirely

          if (distSq < 7225) { // 85px * 85px = 7225
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
          }
        }
      }
      ctx.stroke();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleCTA = (e, href) => {
    e.preventDefault();
    playUIFeedback('click');
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const metrics = [
    { title: 'Fullstack Systems', desc: 'Next.js, Node.js, Express, Firebase' },
    { title: 'Interactive UX', desc: 'GSAP, Canvas, Web Audio API, Framer Motion' },
    { title: 'Robust Architecture', desc: 'Secure APIs, DB Constraints, Scalable Clouds' }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 md:py-32">
      {/* Background Interactive Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Ambient Lights */}
      <div className="absolute top-[20%] left-[10%] w-[35vw] h-[35vw] rounded-full ambient-light-1 z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] rounded-full ambient-light-2 z-0" />

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Intro pill */}
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-8 animate-float cursor-default"
          onMouseEnter={() => playUIFeedback('hover')}
        >
          <Cpu size={12} className="text-indigo-400" />
          <span>Flagship Developer Portfolio</span>
        </div>

        {/* Huge Headline Title */}
        <h1 className="font-display text-5xl md:text-8xl font-black tracking-tight text-white mb-6 uppercase leading-[0.95]">
          <span className="block opacity-90 tracking-tighter">Guy Smolsky</span>
          <span className="block mt-2 text-gradient-purple drop-shadow-[0_0_35px_rgba(99,102,241,0.25)]">
            Fullstack Developer
          </span>
        </h1>

        {/* Premium Tagline */}
        <p className="max-w-2xl mx-auto text-gray-400 text-sm md:text-lg font-medium tracking-wide mb-12 uppercase">
          Crafting ultra-performance web architectures <span className="text-white">//</span> engineering immersive micro-interactions <span className="text-white">//</span> writing beautiful code.
        </p>

        {/* Call to actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
          <a
            href="#projects"
            onClick={(e) => handleCTA(e, '#projects')}
            className="magnetic-target group relative px-8 py-4 w-full sm:w-auto rounded-full font-display font-semibold text-sm tracking-wide bg-white text-black overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 shadow-xl shadow-white/5 hover:shadow-white/10 hover:scale-105 active:scale-95"
            data-cursor-text="View Work"
            onMouseEnter={() => playUIFeedback('hover')}
          >
            <span>Explore Deployed Apps</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#terminal"
            onClick={(e) => handleCTA(e, '#terminal')}
            className="magnetic-target group px-8 py-4 w-full sm:w-auto rounded-full font-display font-semibold text-sm tracking-wide border border-white/10 bg-white/5 text-white overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:scale-105 active:scale-95 shadow-lg shadow-black/20"
            data-cursor-text="SSH Terminal"
            onMouseEnter={() => playUIFeedback('hover')}
          >
            <Terminal size={16} className="text-indigo-400 group-hover:rotate-12 transition-transform" />
            <span>Open SSH Terminal</span>
          </a>
        </div>

        {/* Feature Grid / Real-Time Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {metrics.map((metric, idx) => (
            <div
              key={metric.title}
              onClick={() => {
                playUIFeedback('click');
                setActiveMetric(idx);
              }}
              onMouseEnter={() => playUIFeedback('hover')}
              className={`p-6 rounded-2xl text-left border cursor-pointer transition-all duration-300 ${
                activeMetric === idx
                  ? 'border-indigo-500/30 bg-indigo-500/5 shadow-lg shadow-indigo-500/5'
                  : 'border-white/5 bg-white/1'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                {idx === 0 && <Code size={18} className="text-indigo-400" />}
                {idx === 1 && <Cpu size={18} className="text-cyan-400" />}
                {idx === 2 && <Shield size={18} className="text-emerald-400" />}
                <h3 className="font-display font-semibold text-sm tracking-wider uppercase text-white">
                  {metric.title}
                </h3>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed font-mono">
                {metric.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating accent graphics */}
      <div className="absolute left-[3%] bottom-[15%] text-[9px] font-mono text-gray-700 select-none uppercase tracking-widest hidden md:block">
        [ SYS.ACTIVE: TRUE ]<br />
        [ LOCALHOST.PORT: 5173 ]<br />
        [ GSAP.TIMELINE: ONLINE ]
      </div>
      <div className="absolute right-[3%] bottom-[15%] text-[9px] font-mono text-gray-700 select-none uppercase tracking-widest hidden md:block text-right">
        [ COORDINATES: 32.0853° N, 34.7818° E ]<br />
        [ REGION: IL_TLV ]<br />
        [ STACK: MERN // NEXT.JS ]
      </div>
    </section>
  );
}
