import React, { useEffect, useRef } from 'react';

interface LiveBackgroundProps {
  isDark: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  phaseSpeed: number;
  colorIndex: number;
}

/**
 * Full-viewport ambient live background combining GPU-accelerated aurora silk waves
 * and an interactive HTML5 canvas constellation optimized for desktop, tablet, and mobile phones.
 */
export const LiveBackground: React.FC<LiveBackgroundProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const palette = isDark
      ? [
          { r: 79, g: 209, b: 197 },  // Luminous Sea-Glass
          { r: 243, g: 229, b: 195 }, // Champagne Pearl
          { r: 232, g: 153, b: 115 }, // Warm Copper
        ]
      : [
          { r: 15, g: 76, b: 92 },    // Deep Peacock
          { r: 154, g: 123, b: 62 },  // Antique Brass
          { r: 184, g: 82, b: 46 },   // Terracotta Copper
        ];

    const applyCanvasSize = (nextW: number, nextH: number) => {
      const isMobile = nextW < 640;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      width = nextW;
      height = nextH;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    applyCanvasSize(window.innerWidth, window.innerHeight);

    const particleCount = width < 640 ? 26 : width < 1024 ? 42 : 64;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: -0.15 - Math.random() * 0.35,
      radius: 1.2 + Math.random() * 2.1,
      baseAlpha: isDark ? 0.28 + Math.random() * 0.42 : 0.18 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.015 + Math.random() * 0.02,
      colorIndex: idx % palette.length,
    }));

    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      // Ignore minor mobile browser address-bar height jitters during vertical scroll
      if (nextW === width && Math.abs(nextH - height) < 140) return;

      const prevW = width || 1;
      const prevH = height || 1;
      applyCanvasSize(nextW, nextH);

      for (const p of particles) {
        p.x = (p.x / prevW) * nextW;
        p.y = (p.y / prevH) * nextH;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };

    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointerRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          active: true,
        };
      }
    };

    const handleTouchEnd = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('touchstart', handleTouch, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const maxLinkDist = width < 640 ? 96 : 145;
      const pointer = pointerRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.phase += p.phaseSpeed;
          p.x += p.vx + Math.sin(p.phase) * 0.18;
          p.y += p.vy;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 400 && distSq < 32400) {
              const force = 0.012 * (1 - Math.sqrt(distSq) / 180);
              p.x += dx * force * 0.25;
              p.y += dy * force * 0.25;
            }
          }

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
        }

        const c = palette[p.colorIndex];
        const alpha = p.baseAlpha * (0.72 + 0.28 * Math.sin(p.phase * 1.4));

        // Soft halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha * 0.18})`;
        ctx.fill();

        // Crisp core mote
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
        ctx.fill();

        // Filigree constellation links between nearby motes
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const lineAlpha = (1 - dist / maxLinkDist) * (isDark ? 0.14 : 0.1);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${c.r}, ${c.g}, ${c.b}, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Interactive cursor / touch link
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist * 1.15) {
            const lineAlpha = (1 - dist / (maxLinkDist * 1.15)) * (isDark ? 0.24 : 0.16);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = isDark
              ? `rgba(243, 229, 195, ${lineAlpha})`
              : `rgba(15, 76, 92, ${lineAlpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion && !document.hidden) {
        animationId = requestAnimationFrame(drawFrame);
      }
    };

    const handleVisibilityChange = () => {
      cancelAnimationFrame(animationId);
      if (!document.hidden && !prefersReducedMotion) {
        animationId = requestAnimationFrame(drawFrame);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    drawFrame();

    return () => {
      cancelAnimationFrame(animationId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouch);
      window.removeEventListener('touchmove', handleTouch);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDark]);

  return (
    <div aria-hidden="true" className="live-bg-layer select-none">
      {/* Flowing Aurora Mesh Orbs */}
      <div className="live-aurora-orb live-aurora-orb-1" />
      <div className="live-aurora-orb live-aurora-orb-2" />
      <div className="live-aurora-orb live-aurora-orb-3" />

      {/* Diagonal Shimmer Ribbon */}
      <div className="live-silk-wave" />

      {/* Interactive Constellation & Floating Motes Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
