"use client";

import { useEffect, useRef } from "react";

/**
 * Animated low-poly sea drawn on a 2D canvas: a perspective grid of jittered
 * vertices displaced by layered sine waves, each triangle flat-shaded.
 * No dependencies. Renders a single still frame for reduced-motion users and
 * pauses while off-screen or in a background tab.
 */

const COLS = 18;
const ROWS = 15;
const Z_NEAR = 0.9;
const Z_FAR = 14;
const CAM_HEIGHT = 1.15;
const FPS = 30;

const DEEP: [number, number, number] = [6, 22, 54];
const LIGHT: [number, number, number] = [72, 120, 190];
const SKY_TOP = "#000000";
const SKY_HORIZON = "#030b1c";

/** Small deterministic PRNG so the facet pattern is stable across renders. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wave(x: number, z: number, t: number) {
  return 0.16 * Math.sin(0.85 * x + 0.55 * t) + 0.13 * Math.sin(0.62 * z - 0.7 * t) + 0.07 * Math.sin(1.6 * (x + z) + 0.9 * t);
}

export function LowPolySea({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const rand = mulberry32(58);
    const jitterU = Array.from({ length: ROWS * COLS }, () => (rand() - 0.5) * 0.55);
    const jitterV = Array.from({ length: ROWS * COLS }, () => (rand() - 0.5) * 0.45);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    // Reused vertex buffers: world x, world y, z, screen x, screen y.
    const n = ROWS * COLS;
    const wx = new Float32Array(n);
    const wy = new Float32Array(n);
    const wz = new Float32Array(n);
    const sx = new Float32Array(n);
    const sy = new Float32Array(n);

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = Math.max(1, Math.round(width * dpr));
      canvas!.height = Math.max(1, Math.round(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time: number) {
      const t = time / 1000;
      const horizon = height * 0.36;
      const focal = height * 0.95;
      const halfSpan = (width / 2) * 1.25;
      const cx = width / 2;
      const glowX = cx;
      const glowY = height * 0.5;
      const glowR = Math.max(width, height) * 0.55;

      const sky = ctx!.createLinearGradient(0, 0, 0, horizon);
      sky.addColorStop(0, SKY_TOP);
      sky.addColorStop(1, SKY_HORIZON);
      ctx!.fillStyle = sky;
      ctx!.fillRect(0, 0, width, height);

      for (let r = 0; r < ROWS; r++) {
        const fr = r / (ROWS - 1);
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          const edge = r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1;
          const v = fr + (edge ? 0 : jitterV[i] / (ROWS - 1));
          const z = Z_NEAR * Math.pow(Z_FAR / Z_NEAR, v);
          const u = (c / (COLS - 1)) * 2 - 1 + (edge ? 0 : jitterU[i] / (COLS - 1));
          const x = (u * halfSpan * z) / focal;
          const y = wave(x, z, t);
          wx[i] = x;
          wy[i] = y;
          wz[i] = z;
          sx[i] = cx + u * halfSpan;
          sy[i] = horizon + ((CAM_HEIGHT - y) * focal) / z;
        }
      }

      // Painter's order: far rows first.
      for (let r = ROWS - 2; r >= 0; r--) {
        for (let c = 0; c < COLS - 1; c++) {
          const a = r * COLS + c;
          const b = a + 1;
          const d = a + COLS;
          const e = d + 1;
          // Alternate the diagonal so facets do not line up into stripes.
          if ((r + c) % 2 === 0) {
            tri(a, d, e);
            tri(a, e, b);
          } else {
            tri(a, d, b);
            tri(b, d, e);
          }
        }
      }

      function tri(p: number, q: number, s: number) {
        const ux = wx[q] - wx[p];
        const uy = wy[q] - wy[p];
        const uz = wz[q] - wz[p];
        const vx = wx[s] - wx[p];
        const vy = wy[s] - wy[p];
        const vz = wz[s] - wz[p];
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        const len = Math.hypot(nx, ny, nz) || 1;
        nx /= len;
        ny /= len;
        nz /= len;
        if (ny < 0) {
          nx = -nx;
          ny = -ny;
          nz = -nz;
        }
        // Light from above, slightly in front of and left of the camera.
        const lambert = Math.max(0, nx * -0.35 + ny * 0.8 + nz * -0.48);
        const mx = (sx[p] + sx[q] + sx[s]) / 3;
        const my = (sy[p] + sy[q] + sy[s]) / 3;
        const glow = Math.max(0, 1 - Math.hypot(mx - glowX, (my - glowY) * 1.6) / glowR);
        const fade = Math.min(1, (my - horizon) / (height * 0.12));
        const k = Math.min(1, Math.max(0, (lambert - 0.55) * 1.6 + glow * 0.75)) * (0.35 + 0.65 * fade);
        const R = Math.round(DEEP[0] + (LIGHT[0] - DEEP[0]) * k);
        const G = Math.round(DEEP[1] + (LIGHT[1] - DEEP[1]) * k);
        const B = Math.round(DEEP[2] + (LIGHT[2] - DEEP[2]) * k);
        ctx!.fillStyle = `rgb(${R},${G},${B})`;
        ctx!.strokeStyle = ctx!.fillStyle;
        ctx!.beginPath();
        ctx!.moveTo(sx[p], sy[p]);
        ctx!.lineTo(sx[q], sy[q]);
        ctx!.lineTo(sx[s], sy[s]);
        ctx!.closePath();
        ctx!.fill();
        ctx!.lineWidth = 0.6;
        ctx!.stroke();
      }
    }

    function loop(time: number) {
      raf = requestAnimationFrame(loop);
      if (time - last < 1000 / FPS) return;
      last = time;
      draw(time);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduceMotion || !visible || document.hidden) {
        draw(4000);
        return;
      }
      raf = requestAnimationFrame(loop);
    }

    resize();
    draw(4000);

    const ro = new ResizeObserver(() => {
      resize();
      draw(last || 4000);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(canvas);

    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
