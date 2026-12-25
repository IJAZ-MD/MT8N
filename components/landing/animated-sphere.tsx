"use client";

import { useEffect, useRef } from "react";

const CHARS = "░▒▓█▀▄▌▐│─┤├┴┬╭╮╰╯";
const ALPHA_BUCKETS = 12;

// Pre-compute unit sphere coordinates once at module load
const UNIT_POINTS = (() => {
  const coords: number[] = [];
  for (let phi = 0; phi < Math.PI * 2; phi += 0.16) {
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);
    for (let theta = 0.08; theta < Math.PI; theta += 0.16) {
      const sinTheta = Math.sin(theta);
      coords.push(sinTheta * cosPhi, sinTheta * sinPhi, Math.cos(theta));
    }
  }
  return new Float32Array(coords);
})();

export function AnimatedSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let elapsed = 0;

    // Pre-allocated bucket buffers to avoid per-frame GC or sorting
    const bucketX: number[][] = Array.from({ length: ALPHA_BUCKETS }, () => []);
    const bucketY: number[][] = Array.from({ length: ALPHA_BUCKETS }, () => []);
    const bucketChar: string[][] = Array.from({ length: ALPHA_BUCKETS }, () => []);

    const updateSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "12px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#000000";
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting;
        if (nextVisible && !isVisible) {
          isVisible = true;
          lastTime = performance.now();
          frameId = requestAnimationFrame(render);
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0.01 },
    );
    visibilityObserver.observe(canvas);

    const render = (now: number) => {
      if (!isVisible) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt * 1.15;

      if (width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);

        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) * 0.525;

        // Pre-compute rotation trig once per frame
        const rotZ = elapsed * 0.5;
        const cosZ = Math.cos(rotZ);
        const sinZ = Math.sin(rotZ);

        const rotY = elapsed * 0.3;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);

        const rotX = elapsed * 0.2;
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        for (let b = 0; b < ALPHA_BUCKETS; b++) {
          bucketX[b].length = 0;
          bucketY[b].length = 0;
          bucketChar[b].length = 0;
        }

        const charMax = CHARS.length - 1;
        const bucketMax = ALPHA_BUCKETS - 1;

        for (let i = 0; i < UNIT_POINTS.length; i += 3) {
          const ux = UNIT_POINTS[i];
          const uy = UNIT_POINTS[i + 1];
          const uz = UNIT_POINTS[i + 2];

          // Spin around Z
          const x1 = ux * cosZ - uy * sinZ;
          const y1 = ux * sinZ + uy * cosZ;

          // Rotate around Y
          const newX = x1 * cosY - uz * sinY;
          const z1 = x1 * sinY + uz * cosY;

          // Rotate around X
          const newY = y1 * cosX - z1 * sinX;
          const finalZ = y1 * sinX + z1 * cosX;

          const depth = (finalZ + 1) * 0.5;
          const bucket = Math.max(0, Math.min(bucketMax, (depth * bucketMax) | 0));
          const charIndex = Math.max(0, Math.min(charMax, (depth * charMax) | 0));

          bucketX[bucket].push(centerX + newX * radius);
          bucketY[bucket].push(centerY + newY * radius);
          bucketChar[bucket].push(CHARS[charIndex]);
        }

        // Draw back-to-front by bucket without sorting or string allocations
        for (let b = 0; b < ALPHA_BUCKETS; b++) {
          const xs = bucketX[b];
          if (xs.length === 0) continue;
          const ys = bucketY[b];
          const cs = bucketChar[b];
          ctx.globalAlpha = 0.2 + (b / bucketMax) * 0.8;
          for (let j = 0; j < xs.length; j++) {
            ctx.fillText(cs[j], xs[j], ys[j]);
          }
        }
        ctx.globalAlpha = 1;
      }

      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full will-change-transform"
      style={{ display: "block" }}
    />
  );
}
