import React, { useEffect, useRef } from 'react';

interface LiveBackgroundProps {
  isDark: boolean;
}

interface BokehPearl {
  x: number;
  y: number;
  vy: number;
  radius: number;
  phase: number;
  phaseSpeed: number;
  swayAmp: number;
  alpha: number;
  colorIndex: number;
}

interface SilkRibbon {
  yRatio: number;
  amplitude: number;
  wavelength: number;
  speed: number;
  thickness: number;
  phaseOffset: number;
  colorIndex: number;
}

/**
 * Full-viewport Bioluminescent Deep-Sea Silk Ribbons & Bokeh Pearls live background
 * tuned for Midnight Peacock & Champagne Pearl across phones, tablets, and desktops.
 */
export const LiveBackground: React.FC<LiveBackgroundProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean; strength: number }>({
    x: 0,
    y: 0,
    active: false,
    strength: 0,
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
    let time = 0;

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

    const ribbons: SilkRibbon[] = [
      { yRatio: 0.24, amplitude: 38, wavelength: 0.0026, speed: 0.42, thickness: 95, phaseOffset: 0.0, colorIndex: 0 },
      { yRatio: 0.44, amplitude: 48, wavelength: 0.0021, speed: -0.34, thickness: 120, phaseOffset: 1.7, colorIndex: 1 },
      { yRatio: 0.65, amplitude: 42, wavelength: 0.0028, speed: 0.3, thickness: 105, phaseOffset: 3.1, colorIndex: 0 },
      { yRatio: 0.82, amplitude: 34, wavelength: 0.0023, speed: -0.26, thickness: 85, phaseOffset: 4.5, colorIndex: 2 },
    ];

    const pearlCount = width < 640 ? 18 : width < 1024 ? 26 : 34;
    const pearls: BokehPearl[] = Array.from({ length: pearlCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: 0.14 + Math.random() * 0.28,
      radius: (width < 640 ? 3.5 : 4.5) + Math.random() * (width < 640 ? 11 : 17),
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.01 + Math.random() * 0.015,
      swayAmp: 0.16 + Math.random() * 0.24,
      alpha: isDark ? 0.12 + Math.random() * 0.24 : 0.08 + Math.random() * 0.16,
      colorIndex: idx % palette.length,
    }));

    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (nextW === width && Math.abs(nextH - height) < 140) return;

      const prevW = width || 1;
      const prevH = height || 1;
      applyCanvasSize(nextW, nextH);

      for (const p of pearls) {
        p.x = (p.x / prevW) * nextW;
        p.y = (p.y / prevH) * nextH;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };

    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointerRef.current.x = e.touches[0].clientX;
        pointerRef.current.y = e.touches[0].clientY;
        pointerRef.current.active = true;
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

    const drawRibbon = (ribbon: SilkRibbon, pointerStrength: number) => {
      const c = palette[ribbon.colorIndex];
      const baseY = height * ribbon.yRatio;
      const isPhone = width < 640;
      const step = isPhone ? 22 : 28;
      const ampScale = isPhone ? 0.72 : 1;
      const bandThickness = ribbon.thickness * (isPhone ? 0.75 : 1);

      const topPoints: Array<{ x: number; y: number }> = [];
      const bottomPoints: Array<{ x: number; y: number }> = [];

      for (let x = -step; x <= width + step * 2; x += step) {
        const wave1 = Math.sin(x * ribbon.wavelength + time * ribbon.speed + ribbon.phaseOffset);
        const wave2 = Math.cos(x * ribbon.wavelength * 0.58 - time * ribbon.speed * 0.7 + ribbon.phaseOffset);

        let pointerLift = 0;
        if (pointerStrength > 0.02) {
          const dx = x - pointerRef.current.x;
          const dy = baseY - pointerRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 240) {
            pointerLift = -Math.cos((dist / 240) * (Math.PI / 2)) * 28 * pointerStrength;
          }
        }

        const crestY = baseY + (wave1 * 0.7 + wave2 * 0.45) * ribbon.amplitude * ampScale + pointerLift;
        const thicknessMod = bandThickness * (0.72 + 0.28 * Math.sin(x * ribbon.wavelength * 0.9 + time * 0.6));

        topPoints.push({ x, y: crestY });
        bottomPoints.push({ x, y: crestY + thicknessMod });
      }

      // 1. Translucent silk ribbon body
      const grad = ctx.createLinearGradient(0, baseY - ribbon.amplitude, 0, baseY + bandThickness + ribbon.amplitude);
      const bodyAlpha = isDark ? 0.11 : 0.07;
      grad.addColorStop(0, `rgba(${c.r}, ${c.g}, ${c.b}, ${bodyAlpha * 1.45})`);
      grad.addColorStop(0.45, `rgba(${c.r}, ${c.g}, ${c.b}, ${bodyAlpha * 0.75})`);
      grad.addColorStop(1, `rgba(${c.r}, ${c.g}, ${c.b}, 0)`);

      ctx.beginPath();
      ctx.moveTo(topPoints[0].x, topPoints[0].y);
      for (let i = 1; i < topPoints.length; i++) {
        const prev = topPoints[i - 1];
        const curr = topPoints[i];
        ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
      }
      for (let i = bottomPoints.length - 1; i >= 0; i--) {
        const pt = bottomPoints[i];
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // 2. Bioluminescent silk rim shimmer along the upper crest
      const rimGrad = ctx.createLinearGradient(0, 0, width, 0);
      const rimAlpha = isDark ? 0.28 : 0.16;
      rimGrad.addColorStop(0, `rgba(${c.r}, ${c.g}, ${c.b}, 0)`);
      rimGrad.addColorStop(0.25, `rgba(${c.r}, ${c.g}, ${c.b}, ${rimAlpha})`);
      rimGrad.addColorStop(0.55, isDark ? `rgba(243, 229, 195, ${rimAlpha * 1.15})` : `rgba(154, 123, 62, ${rimAlpha})`);
      rimGrad.addColorStop(0.8, `rgba(${c.r}, ${c.g}, ${c.b}, ${rimAlpha * 0.85})`);
      rimGrad.addColorStop(1, `rgba(${c.r}, ${c.g}, ${c.b}, 0)`);

      ctx.beginPath();
      ctx.moveTo(topPoints[0].x, topPoints[0].y);
      for (let i = 1; i < topPoints.length; i++) {
        const prev = topPoints[i - 1];
        const curr = topPoints[i];
        ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
      }
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = isPhone ? 1.1 : 1.4;
      ctx.stroke();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        time += 0.016;
      }

      const pointer = pointerRef.current;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.06;

      // Render layered flowing silk ribbons
      for (const ribbon of ribbons) {
        drawRibbon(ribbon, pointer.strength);
      }

      // Render soft drifting champagne & sea-glass bokeh pearls
      for (const p of pearls) {
        if (!prefersReducedMotion) {
          p.phase += p.phaseSpeed;
          p.y -= p.vy;
          p.x += Math.sin(p.phase) * p.swayAmp;

          if (p.y < -p.radius * 2) {
            p.y = height + p.radius * 2;
            p.x = Math.random() * width;
          }
          if (p.x < -p.radius * 2) p.x = width + p.radius * 2;
          else if (p.x > width + p.radius * 2) p.x = -p.radius * 2;
        }

        const c = palette[p.colorIndex];
        const pulseAlpha = p.alpha * (0.7 + 0.3 * Math.sin(p.phase * 1.3));

        const bokehGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        bokehGrad.addColorStop(0, `rgba(${c.r}, ${c.g}, ${c.b}, ${pulseAlpha * 0.9})`);
        bokehGrad.addColorStop(0.55, `rgba(${c.r}, ${c.g}, ${c.b}, ${pulseAlpha * 0.35})`);
        bokehGrad.addColorStop(1, `rgba(${c.r}, ${c.g}, ${c.b}, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = bokehGrad;
        ctx.fill();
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
      {/* Subtle Ambient Peacock & Champagne Depth */}
      <div className="live-aurora-orb live-aurora-orb-1" />
      <div className="live-aurora-orb live-aurora-orb-2" />

      {/* Bioluminescent Deep-Sea Silk Ribbons & Bokeh Pearls Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
