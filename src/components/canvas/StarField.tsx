"use client";

// ============================================
// INTERACTIVE 3D STAR FIELD CANVAS
// Deep-space particle system with:
// - Multi-layer parallax depth (z-axis simulation)
// - Smooth mouse-tracking with lerp easing
// - Occasional shooting stars
// - Per-depth color grading (near=bright, far=dim blue)
// ============================================

import { useEffect, useRef, useCallback } from "react";

interface Star {
  x: number;
  y: number;
  z: number;        // depth 0=far, 1=near
  size: number;
  opacity: number;
  speed: number;
  twinkleOffset: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  opacity: number;
  life: number;
  maxLife: number;
}

interface StarFieldProps {
  particleCount?: number;
  className?: string;
}

export default function StarField({
  particleCount = 180,
  className = "",
}: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothMouseRef = useRef({ x: 0, y: 0 });
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const animationRef = useRef<number>(0);
  const dimensionsRef = useRef({ width: 0, height: 0 });
  const lastShootingRef = useRef(0);

  const initStars = useCallback(
    (width: number, height: number) => {
      const stars: Star[] = [];
      for (let i = 0; i < particleCount; i++) {
        const z = Math.random();
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          size: 0.4 + z * 2.2,
          opacity: 0.08 + z * 0.55,
          speed: 0.03 + z * 0.18,
          twinkleOffset: Math.random() * Math.PI * 2,
        });
      }
      starsRef.current = stars;
    },
    [particleCount]
  );

  const spawnShootingStar = useCallback((width: number, height: number) => {
    const angle = -Math.PI / 6 + (Math.random() - 0.5) * (Math.PI / 4);
    const speed = 6 + Math.random() * 8;
    shootingStarsRef.current.push({
      x: Math.random() * width * 0.8 + width * 0.1,
      y: Math.random() * height * 0.4,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: 60 + Math.random() * 80,
      opacity: 0.8 + Math.random() * 0.2,
      life: 0,
      maxLife: 50 + Math.random() * 30,
    });
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = dimensionsRef.current;

    // Smooth mouse lerp (0.06 = easing factor)
    const sm = smoothMouseRef.current;
    const tm = mouseRef.current;
    sm.x += (tm.x - sm.x) * 0.06;
    sm.y += (tm.y - sm.y) * 0.06;

    // Normalized offset from center (-1 to 1)
    const mx = (sm.x - width / 2) / (width / 2);
    const my = (sm.y - height / 2) / (height / 2);

    ctx.clearRect(0, 0, width, height);

    const now = Date.now();

    // --- Shooting stars (more frequent, occasionally double-spawn) ---
    if (now - lastShootingRef.current > 1200 + Math.random() * 1800) {
      lastShootingRef.current = now;
      spawnShootingStar(width, height);
      if (Math.random() < 0.35) spawnShootingStar(width, height);
    }

    shootingStarsRef.current = shootingStarsRef.current.filter((s) => {
      s.x += s.vx;
      s.y += s.vy;
      s.life++;

      const progress = s.life / s.maxLife;
      const fadeOut = 1 - progress;
      const alpha = s.opacity * fadeOut;

      if (alpha <= 0.01 || s.life >= s.maxLife) return false;

      const tailX = s.x - s.vx * (s.length / Math.hypot(s.vx, s.vy));
      const tailY = s.y - s.vy * (s.length / Math.hypot(s.vx, s.vy));

      const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
      grad.addColorStop(0, `rgba(255,255,255,0)`);
      grad.addColorStop(0.7, `rgba(180,210,255,${alpha * 0.5})`);
      grad.addColorStop(1, `rgba(255,255,255,${alpha})`);

      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(s.x, s.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Glow head
      const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 4);
      glow.addColorStop(0, `rgba(255,255,255,${alpha})`);
      glow.addColorStop(1, `rgba(255,255,255,0)`);
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      return true;
    });

    // --- Connection lines between close stars (constellation style) ---
    const stars = starsRef.current;
    ctx.lineWidth = 0.5;
    for (let i = 0; i < stars.length; i++) {
      const parallaxI = stars[i].z * 28;
      const xi = stars[i].x + mx * parallaxI;
      const yi = stars[i].y + my * parallaxI;
      for (let j = i + 1; j < stars.length; j++) {
        const parallaxJ = stars[j].z * 28;
        const xj = stars[j].x + mx * parallaxJ;
        const yj = stars[j].y + my * parallaxJ;
        const dx = xi - xj;
        const dy = yi - yj;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          const avg = (stars[i].z + stars[j].z) / 2;
          const lineAlpha = (1 - dist / 130) * 0.22 * (0.3 + avg * 0.7);
          ctx.strokeStyle = `rgba(${Math.round(80 + avg * 80)},${Math.round(120 + avg * 60)},255,${lineAlpha})`;
          ctx.beginPath();
          ctx.moveTo(xi, yi);
          ctx.lineTo(xj, yj);
          ctx.stroke();
        }
      }
    }

    // --- Draw stars ---
    for (const star of stars) {
      // Drift upward
      star.y -= star.speed;
      if (star.y < -10) {
        star.y = height + 10;
        star.x = Math.random() * width;
      }

      // Parallax: near stars (high z) move more with mouse
      const parallax = star.z * 28;
      const drawX = star.x + mx * parallax;
      const drawY = star.y + my * parallax;

      // Twinkle
      const t = now * 0.0007 * (0.5 + star.z * 0.5) + star.twinkleOffset;
      const twinkle = Math.sin(t) * 0.2;
      const alpha = Math.max(0.03, star.opacity + twinkle);

      // Near = white/warm, far = dim blue
      let r: number, g: number, b: number;
      if (star.z > 0.75) {
        // Near: bright white with warm tint
        r = 220; g = 230; b = 255;
      } else if (star.z > 0.4) {
        // Mid: soft blue-white
        r = 140; g = 170; b = 230;
      } else {
        // Far: deep blue
        r = 59; g = 100; b = 200;
      }

      const baseSize = star.size * (0.4 + star.z * 0.6);

      // Scale up stars near the cursor
      const mdx = drawX - sm.x;
      const mdy = drawY - sm.y;
      const distToMouse = Math.sqrt(mdx * mdx + mdy * mdy);
      const INFLUENCE = 140;
      const scaleFactor =
        distToMouse < INFLUENCE ? 1 + (1 - distToMouse / INFLUENCE) * 2.6 : 1;
      const drawSize = baseSize * scaleFactor;
      const finalAlpha = Math.min(1, alpha * (distToMouse < INFLUENCE ? 1 + (1 - distToMouse / INFLUENCE) * 0.6 : 1));

      // Glow for near/bright stars and hovered stars
      if (star.z > 0.6 && finalAlpha > 0.3 || scaleFactor > 1.3) {
        const glowR = drawSize * (scaleFactor > 1.3 ? 4 : 3);
        const glowAlpha = scaleFactor > 1.3 ? finalAlpha * 0.55 : finalAlpha * 0.4;
        const grd = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, glowR);
        grd.addColorStop(0, `rgba(${r},${g},${b},${glowAlpha})`);
        grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.beginPath();
        ctx.arc(drawX, drawY, glowR, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(drawX, drawY, drawSize, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${finalAlpha})`;
      ctx.fill();
    }

    animationRef.current = requestAnimationFrame(animate);
  }, [spawnShootingStar]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) ctx.scale(dpr, dpr);

      dimensionsRef.current = { width: w, height: h };

      if (starsRef.current.length === 0) {
        initStars(w, h);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    // Initialize smooth mouse to center
    smoothMouseRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    mouseRef.current = { ...smoothMouseRef.current };

    resize();
    initStars(dimensionsRef.current.width, dimensionsRef.current.height);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationRef.current);
    };
  }, [animate, initStars]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
