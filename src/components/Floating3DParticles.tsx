"use client";

import React, { useEffect, useRef } from "react";
import styles from "./Floating3DParticles.module.css";

export interface Floating3DParticlesProps {
  className?: string;
  quantity?: number;
  color?: string;
  opacity?: number;
  size?: number;
  drift?: number;
  depth?: number;
}

interface Particle {
  angle: number;
  radius: number;
  z: number;
  angularSpeed: number;
  radialSpeed: number;
  zSpeed: number;
  sizeFactor: number;
  alphaFactor: number;
  phase: number;
  phaseSpeed: number;
}

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function parseHexColor(hex: string): RgbColor {
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return { r, g, b };
    }
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return { r, g, b };
    }
  }
  return { r: 76, g: 166, b: 255 };
}

export function Floating3DParticles({
  className,
  quantity = 240,
  color = "#4CA6FF",
  opacity = 0.3,
  size = 3.5,
  drift = 0.45,
  depth = 0.6,
}: Floating3DParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const colorRef = useRef<RgbColor>(parseHexColor(color));
  const opacityRef = useRef<number>(opacity);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    colorRef.current = parseHexColor(color);
    opacityRef.current = opacity;
    redrawRef.current?.();
  }, [color, opacity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let maxRadius = 1;
    let particles: Particle[] = [];
    let animationFrameId: number | null = null;
    let isIntersecting = true;
    let isPageVisible = !document.hidden;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    const createParticle = (initialZ?: number): Particle => {
      const z = initialZ ?? 0.08 + Math.random() * 0.92;
      return {
        angle: Math.random() * Math.PI * 2,
        radius: Math.sqrt(Math.random()) * maxRadius * 1.18,
        z,
        angularSpeed: (Math.random() - 0.5) * 0.0014 * drift,
        radialSpeed: (Math.random() - 0.5) * 0.14 * drift,
        zSpeed: -(0.00045 + Math.random() * 0.00085) * drift,
        sizeFactor: 0.42 + Math.random() * 0.78,
        alphaFactor: 0.45 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.007 + Math.random() * 0.012,
      };
    };

    const seedParticles = () => {
      particles = Array.from({ length: quantity }, () => createParticle());
    };

    const updateCanvasSize = () => {
      const parent = canvas.parentElement;
      const rect = parent
        ? parent.getBoundingClientRect()
        : canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (nextWidth === width && nextHeight === height && nextDpr === dpr) {
        return;
      }

      const prevMaxRadius = maxRadius;
      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;
      maxRadius = Math.hypot(width, height) * 0.58;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        seedParticles();
      } else if (prevMaxRadius > 1) {
        const scale = maxRadius / prevMaxRadius;
        for (const p of particles) {
          p.radius *= scale;
        }
      }
    };

    const renderFrame = (advance: boolean) => {
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const { r, g, b } = colorRef.current;
      const baseOpacity = opacityRef.current;
      const clampedDepth = Math.max(0.2, Math.min(1.5, depth));
      const focalLength = 1 / clampedDepth;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (advance) {
          p.angle += p.angularSpeed;
          p.radius += p.radialSpeed;
          p.z += p.zSpeed;
          p.phase += p.phaseSpeed;

          if (p.radius < 12) {
            p.radius = 12;
            p.radialSpeed = Math.abs(p.radialSpeed);
          } else if (p.radius > maxRadius * 1.25) {
            p.radius = maxRadius * 1.25;
            p.radialSpeed = -Math.abs(p.radialSpeed);
          }

          if (p.z <= 0.06) {
            p.z = 1;
            p.angle = Math.random() * Math.PI * 2;
            p.radius = Math.sqrt(Math.random()) * maxRadius * 1.18;
          } else if (p.z > 1) {
            p.z = 0.08;
          }
        }

        // 3D perspective projection from polar coordinates
        const perspective = focalLength / (focalLength + p.z * 2.15);
        const x = cx + Math.cos(p.angle) * p.radius * perspective;
        const y = cy + Math.sin(p.angle) * p.radius * perspective;

        const projectedRadius = Math.max(
          0.55,
          size * p.sizeFactor * perspective * 0.9
        );

        if (
          x < -projectedRadius * 2 ||
          x > width + projectedRadius * 2 ||
          y < -projectedRadius * 2 ||
          y > height + projectedRadius * 2
        ) {
          continue;
        }

        // Smooth edge fade near both near and far depth planes
        const nearFade = p.z < 0.18 ? (p.z - 0.06) / 0.12 : 1;
        const farFade = p.z > 0.84 ? (1 - p.z) / 0.16 : 1;
        const depthFade = Math.max(0, Math.min(1, nearFade * farFade));
        const twinkle = 0.82 + 0.18 * Math.sin(p.phase);
        const alpha =
          baseOpacity *
          p.alphaFactor *
          depthFade *
          twinkle *
          (0.4 + 0.6 * perspective);

        if (alpha <= 0.005) continue;

        ctx.beginPath();
        ctx.arc(x, y, projectedRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const tick = () => {
      if (!isIntersecting || !isPageVisible || reducedMotion) {
        animationFrameId = null;
        return;
      }
      renderFrame(true);
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const syncPlayback = () => {
      if (reducedMotion) {
        stopLoop();
        renderFrame(false);
        return;
      }
      if (isIntersecting && isPageVisible) {
        if (animationFrameId === null) {
          animationFrameId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    redrawRef.current = () => {
      if (reducedMotion || animationFrameId === null) {
        renderFrame(false);
      }
    };

    updateCanvasSize();
    renderFrame(false);
    syncPlayback();

    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize();
      if (reducedMotion || animationFrameId === null) {
        renderFrame(false);
      }
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    } else {
      resizeObserver.observe(canvas);
    }

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isIntersecting = entries.some((entry) => entry.isIntersecting);
        syncPlayback();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncPlayback();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      syncPlayback();
    };
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      redrawRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [quantity, size, drift, depth]);

  return (
    <canvas
      ref={canvasRef}
      className={[styles.canvas, className].filter(Boolean).join(" ")}
      aria-hidden="true"
    />
  );
}

export default Floating3DParticles;
