import React, { useEffect, useRef } from 'react';

interface LiveBackgroundProps {
  isDark: boolean;
}

/**
 * Full-viewport 3D Rippling Wave Matrix live background rendered on a retina HTML5 canvas
 * with subtle Midnight Peacock & Champagne Pearl aurora depth, optimized for phones, tablets, and desktops.
 */
export const LiveBackground: React.FC<LiveBackgroundProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ nx: number; ny: number; active: boolean; strength: number }>({
    nx: 0.5,
    ny: 0.5,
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

    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      // Ignore mobile browser URL-bar height changes during vertical scroll
      if (nextW === width && Math.abs(nextH - height) < 140) return;
      applyCanvasSize(nextW, nextH);
    };

    const handleMouseMove = (e: MouseEvent) => {
      pointerRef.current.nx = e.clientX / (width || 1);
      pointerRef.current.ny = e.clientY / (height || 1);
      pointerRef.current.active = true;
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };

    const handleTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointerRef.current.nx = e.touches[0].clientX / (width || 1);
        pointerRef.current.ny = e.touches[0].clientY / (height || 1);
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

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        time += 0.016;
      }

      const pointer = pointerRef.current;
      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.06;

      const isPhone = width < 640;
      const isTablet = width >= 640 && width < 1024;
      const cols = isPhone ? 16 : isTablet ? 26 : 34;
      const rows = isPhone ? 14 : isTablet ? 18 : 22;

      const fov = isPhone ? 460 : 620;
      const spacingX = isPhone ? 58 : 74;
      const spacingZ = isPhone ? 54 : 64;
      const waveAmp = isPhone ? 24 : 34;

      const centerX = width * 0.5;
      const horizonY = height * (isPhone ? 0.42 : 0.44);
      const cameraHeight = isPhone ? 145 : 170;

      // Subtle mouse/touch tilt
      const tiltX = (pointer.nx - 0.5) * pointer.strength * 45;

      // Precompute projected grid points
      const projected: Array<Array<{ sx: number; sy: number; scale: number; crest: number; ripple: number }>> =
        new Array(rows);

      for (let rz = 0; rz < rows; rz++) {
        projected[rz] = new Array(cols);
        const zDepth = (rz + 1) * spacingZ;
        const scale = fov / (fov + zDepth);

        for (let cx = 0; cx < cols; cx++) {
          const gridX = (cx - (cols - 1) / 2) * spacingX + tiltX * (1 - rz / rows);

          // Multi-harmonic organic wave
          const w1 = Math.sin(cx * 0.34 + time * 1.15) * Math.cos(rz * 0.32 + time * 0.85);
          const w2 = Math.sin((cx + rz) * 0.24 - time * 0.95) * 0.55;
          const w3 = Math.cos(cx * 0.18 - rz * 0.22 + time * 0.6) * 0.35;

          // Interactive pointer / touch ripple
          let ripple = 0;
          if (pointer.strength > 0.02) {
            const normCx = cx / (cols - 1);
            const normRz = rz / (rows - 1);
            const dist = Math.hypot(normCx - pointer.nx, normRz - pointer.ny);
            if (dist < 0.42) {
              ripple = Math.sin(dist * 24 - time * 5.2) * (1 - dist / 0.42) * pointer.strength;
            }
          }

          const elevation = (w1 + w2 + w3) * waveAmp + ripple * 28;
          const worldY = cameraHeight - elevation;

          const sx = centerX + gridX * scale;
          const sy = horizonY + worldY * scale;
          const crest = Math.max(0, Math.min(1, (w1 + w2 + 1.2) / 2.4));

          projected[rz][cx] = { sx, sy, scale, crest, ripple: Math.abs(ripple) };
        }
      }

      // 1. Draw delicate 3D perspective mesh hairlines (back to front)
      ctx.lineWidth = isPhone ? 0.65 : 0.8;
      for (let rz = rows - 1; rz >= 0; rz--) {
        const depthFade = 1 - rz / rows;
        for (let cx = 0; cx < cols; cx++) {
          const pt = projected[rz][cx];
          const baseLineAlpha = (isDark ? 0.14 : 0.09) * depthFade * (0.55 + pt.crest * 0.65);

          // Connect right neighbor
          if (cx < cols - 1) {
            const right = projected[rz][cx + 1];
            ctx.beginPath();
            ctx.moveTo(pt.sx, pt.sy);
            ctx.lineTo(right.sx, right.sy);
            ctx.strokeStyle = isDark
              ? pt.crest > 0.62
                ? `rgba(243, 229, 195, ${baseLineAlpha})`
                : `rgba(79, 209, 197, ${baseLineAlpha})`
              : pt.crest > 0.62
              ? `rgba(154, 123, 62, ${baseLineAlpha})`
              : `rgba(15, 76, 92, ${baseLineAlpha})`;
            ctx.stroke();
          }

          // Connect forward neighbor
          if (rz > 0) {
            const front = projected[rz - 1][cx];
            ctx.beginPath();
            ctx.moveTo(pt.sx, pt.sy);
            ctx.lineTo(front.sx, front.sy);
            ctx.strokeStyle = isDark
              ? `rgba(79, 209, 197, ${baseLineAlpha * 0.85})`
              : `rgba(15, 76, 92, ${baseLineAlpha * 0.85})`;
            ctx.stroke();
          }
        }
      }

      // 2. Draw luminous matrix nodes on wave crests and intersections
      for (let rz = rows - 1; rz >= 0; rz--) {
        const depthFade = 1 - rz / rows;
        for (let cx = 0; cx < cols; cx++) {
          const pt = projected[rz][cx];
          if (pt.sx < -20 || pt.sx > width + 20 || pt.sy < -20 || pt.sy > height + 20) continue;

          const nodeRadius = Math.max(0.85, (isPhone ? 2.1 : 2.6) * pt.scale * (0.7 + pt.crest * 0.55));
          const alpha = (isDark ? 0.34 : 0.24) * depthFade * (0.5 + pt.crest * 0.8) + pt.ripple * 0.25;

          const rgb = isDark
            ? pt.ripple > 0.28
              ? '232, 153, 115' // Warm Copper ripple highlight
              : pt.crest > 0.6
              ? '243, 229, 195' // Champagne Pearl crest
              : '79, 209, 197'  // Sea-Glass matrix
            : pt.ripple > 0.28
            ? '184, 82, 46'     // Terracotta Copper ripple
            : pt.crest > 0.6
            ? '154, 123, 62'    // Antique Brass crest
            : '15, 76, 92';     // Deep Peacock

          // Soft glow halo on prominent wave crests
          if (pt.crest > 0.45 || pt.ripple > 0.2) {
            ctx.beginPath();
            ctx.arc(pt.sx, pt.sy, nodeRadius * 2.7, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.24, alpha * 0.3)})`;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, nodeRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.88, alpha)})`;
          ctx.fill();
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
      {/* Subtle Ambient Peacock & Champagne Depth */}
      <div className="live-aurora-orb live-aurora-orb-1" />
      <div className="live-aurora-orb live-aurora-orb-2" />

      {/* 3D Rippling Wave Matrix Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
