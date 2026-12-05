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
 * and an interactive HTML5 canvas constellation of Midnight Peacock & Champagne Pearl motes.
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

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = width < 640 ? 28 : width < 1024 ? 44 : 64;
    const particles: Particle[] = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: -0.15 - Math.random() * 0.35,
      radius: 1.2 + Math.random() * 2.2,
      baseAlpha: isDark ? 0.25 + Math.random() * 0.45 : 0.18 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.015 + Math.random() * 0.02,
      colorIndex: idx % palette.length,
    }));

    const handleMouseMove = (e: MouseEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const maxLinkDist = width < 640 ? 105 : 145;
      const pointer = pointerRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.phase += p.phaseSpeed;
          p.x += p.vx + Math.sin(p.phase) * 0.18;
          p.y += p.vy;

          // Subtle cursor attraction / drift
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
        ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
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

        // Interactive cursor link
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

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDark]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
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
