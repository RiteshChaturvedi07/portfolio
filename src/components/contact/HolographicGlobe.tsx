import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

interface GlobePoint {
  lat: number;
  lon: number;
  isIndia: boolean;
}

/**
 * Coarse real-world landmass bounding approximations so the holographic
 * dotted globe displays recognizable continents with India prominently highlighted.
 */
function isLand(lat: number, lon: number): boolean {
  // India & South Asia
  if (lat >= 8 && lat <= 35 && lon >= 68 && lon <= 92) {
    // Taper southern peninsula
    if (lat < 20 && (lon < 72 + (20 - lat) * 0.45 || lon > 86 - (20 - lat) * 0.4)) return false;
    return true;
  }
  // Europe & Eurasia
  if (lat >= 36 && lat <= 68 && lon >= -10 && lon <= 140) return true;
  // Southeast Asia & East Asia
  if (lat >= 10 && lat <= 42 && lon >= 92 && lon <= 125) return true;
  // Africa
  if (lat >= -34 && lat <= 34 && lon >= -16 && lon <= 50) {
    if (lat < 5 && lon < 10) return false;
    return true;
  }
  // North America
  if (lat >= 15 && lat <= 66 && lon >= -135 && lon <= -58) return true;
  // South America
  if (lat >= -52 && lat <= 12 && lon >= -80 && lon <= -35) {
    if (lat < -20 && lon > -50) return false;
    return true;
  }
  // Australia
  if (lat >= -38 && lat <= -12 && lon >= 114 && lon <= 152) return true;
  return false;
}

function isIndiaRegion(lat: number, lon: number): boolean {
  if (lat >= 8 && lat <= 35 && lon >= 68 && lon <= 92) {
    if (lat < 20 && (lon < 72 + (20 - lat) * 0.45 || lon > 86 - (20 - lat) * 0.4)) return false;
    return true;
  }
  return false;
}

function generateGlobePoints(): GlobePoint[] {
  const pts: GlobePoint[] = [];
  for (let lat = -78; lat <= 78; lat += 6) {
    const cosLat = Math.cos((lat * Math.PI) / 180);
    const lonStep = Math.max(6, Math.round(6 / Math.max(0.25, cosLat)));
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (isLand(lat, lon)) {
        pts.push({ lat, lon, isIndia: isIndiaRegion(lat, lon) });
      }
    }
  }
  return pts;
}

const GLOBE_POINTS = generateGlobePoints();
// Approximate region coordinates for Ambikapur, Chhattisgarh, India (city-level only)
const AMBIKAPUR_LAT = 23.12;
const AMBIKAPUR_LON = 83.2;

export const HolographicGlobe: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    // Start rotated toward India (longitude ~83°E)
    let rotY = -1.42;
    let rotX = 0.32;
    let targetRotX = 0.32;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let orbitAngle = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        rotY += dx * 0.007;
        targetRotX = Math.max(-0.7, Math.min(0.85, targetRotX + dy * 0.005));
        lastX = e.clientX;
        lastY = e.clientY;
      } else if (!reduced) {
        const rect = canvas.getBoundingClientRect();
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotX = 0.32 + ny * 0.25;
      }
    };

    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const project = (latDeg: number, lonDeg: number, radius: number, cx: number, cy: number) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180 + rotY;
      const x0 = radius * Math.cos(lat) * Math.sin(lon);
      const y0 = -radius * Math.sin(lat);
      const z0 = radius * Math.cos(lat) * Math.cos(lon);

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y1 = y0 * cosX - z0 * sinX;
      const z1 = y0 * sinX + z0 * cosX;

      return { x: cx + x0, y: cy + y1, z: z1 };
    };

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const accent = isDark ? '#39F58A' : '#087F5B';
      const accentRgb = isDark ? '57, 245, 138' : '8, 127, 91';
      const mutedRgb = isDark ? '160, 174, 166' : '83, 97, 90';

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.37;

      // Soft emerald atmospheric halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.25, cx, cy, radius * 1.38);
      halo.addColorStop(0, `rgba(${accentRgb}, ${isDark ? 0.16 : 0.1})`);
      halo.addColorStop(0.65, `rgba(${accentRgb}, ${isDark ? 0.06 : 0.03})`);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // Subtle wireframe sphere outline & latitude/longitude lines
      ctx.strokeStyle = `rgba(${accentRgb}, ${isDark ? 0.18 : 0.22})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Tilted orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28);
      ctx.strokeStyle = `rgba(${accentRgb}, ${isDark ? 0.24 : 0.28})`;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.28, radius * 0.36, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting signal particle
      const px = Math.cos(orbitAngle) * radius * 1.28;
      const py = Math.sin(orbitAngle) * radius * 0.36;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Dotted landmasses
      for (const pt of GLOBE_POINTS) {
        const p = project(pt.lat, pt.lon, radius, cx, cy);
        if (p.z < -radius * 0.18) continue;
        const depthAlpha = Math.max(0.12, (p.z + radius) / (2 * radius));
        ctx.fillStyle = pt.isIndia
          ? `rgba(${accentRgb}, ${Math.min(1, depthAlpha + 0.35)})`
          : `rgba(${mutedRgb}, ${depthAlpha * 0.65})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, pt.isIndia ? 2.1 : 1.35, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ambikapur, India location beacon
      const beacon = project(AMBIKAPUR_LAT, AMBIKAPUR_LON, radius, cx, cy);
      if (beacon.z > 0) {
        const pulse = reduced ? 9 : 7 + Math.sin(orbitAngle * 3) * 4;
        ctx.strokeStyle = `rgba(${accentRgb}, 0.65)`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(beacon.x, beacon.y, pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(beacon.x, beacon.y, 4, 0, Math.PI * 2);
        ctx.fill();

        // Crisp label callout
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = isDark ? '#F2F5F3' : '#101713';
        ctx.fillText('Ambikapur, IN', beacon.x + 11, beacon.y + 4);
      }
    };

    const tick = () => {
      if (isVisible) {
        rotX += (targetRotX - rotX) * 0.08;
        if (!dragging && !reduced) {
          rotY += 0.0024;
          orbitAngle += 0.014;
        }
        draw();
      }
      if (!reduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    draw();
    if (!reduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      className="relative h-[320px] sm:h-[380px] w-full select-none overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive holographic globe highlighting India and Ambikapur"
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />
      <div className="pointer-events-none absolute left-4 top-3.5 font-mono text-[10px] text-[var(--text-muted)]">
        Base · Chhattisgarh, India (Drag to rotate)
      </div>
      <div className="pointer-events-none absolute bottom-3.5 right-4 font-mono text-[10px] text-[var(--accent)]">
        Open to Hyderabad · Bengaluru · Pune · Gurgaon · Remote
      </div>
    </div>
  );
};
