import React, { useEffect, useRef } from 'react';
import type { EnvironmentId, ParticleIntensity } from './environments';
import { ENVIRONMENT_MAP } from './environments';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';

interface ParticleCanvasProps {
  environment: EnvironmentId;
  enabled: boolean;
  intensity: ParticleIntensity;
  reducedMotion: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number; // 0.35 (far) to 1.15 (near)
  opacity: number;
  baseOpacity: number;
  rotation: number;
  angularVelocity: number;
  phase: number;
  windFactor: number;
  color: string;
  life: number;
  maxLife: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const INTENSITY_MULTIPLIER: Record<ParticleIntensity, number> = {
  low: 0.55,
  medium: 1.0,
  high: 1.45,
};

const BASE_COUNTS: Record<EnvironmentId, number> = {
  engineer: 26,
  haru: 44,
  natsu: 34,
  aki: 36,
  fuyu: 58,
  himalayan: 76,
};

function drawSakuraPetal(ctx: CanvasRenderingContext2D, size: number, flutter: number) {
  ctx.scale(1, 0.55 + Math.abs(Math.cos(flutter)) * 0.45);
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.85, -size * 0.75, size * 0.9, size * 0.45, 0, size);
  ctx.bezierCurveTo(-size * 0.9, size * 0.45, -size * 0.85, -size * 0.75, 0, -size);
  ctx.closePath();
  ctx.fill();
}

function drawMapleLeaf(ctx: CanvasRenderingContext2D, size: number, flutter: number) {
  ctx.scale(1, 0.65 + Math.abs(Math.sin(flutter)) * 0.35);
  ctx.beginPath();
  ctx.moveTo(0, -size * 1.15);
  ctx.lineTo(size * 0.25, -size * 0.45);
  ctx.lineTo(size * 0.95, -size * 0.55);
  ctx.lineTo(size * 0.45, -size * 0.05);
  ctx.lineTo(size * 0.85, size * 0.45);
  ctx.lineTo(size * 0.22, size * 0.35);
  ctx.lineTo(0, size * 0.85);
  ctx.lineTo(-size * 0.22, size * 0.35);
  ctx.lineTo(-size * 0.85, size * 0.45);
  ctx.lineTo(-size * 0.45, -size * 0.05);
  ctx.lineTo(-size * 0.95, -size * 0.55);
  ctx.lineTo(-size * 0.25, -size * 0.45);
  ctx.closePath();
  ctx.fill();
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  environment,
  enabled,
  intensity,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cap = useDeviceCapability();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = ENVIRONMENT_MAP[environment].palette;
    const count = Math.max(
      10,
      Math.round(
        BASE_COUNTS[environment] *
          INTENSITY_MULTIPLIER[intensity] *
          cap.particleBudgetScale
      )
    );

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let tabHidden = document.hidden;

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    let shootingStar: ShootingStar | null = null;
    let nextMeteorAt = 4.5 + Math.random() * 5;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, cap.maxDpr);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const createParticle = (scatterY = true): Particle => {
      const depth = 0.38 + Math.random() * 0.78;
      const color =
        palette.particleColors[
          Math.floor(Math.random() * palette.particleColors.length)
        ];

      if (environment === 'himalayan') {
        return {
          x: Math.random() * width,
          y: Math.random() * height * 0.72,
          vx: 0,
          vy: 0,
          size: (0.7 + Math.random() * 1.7) * depth,
          depth,
          opacity: 0.2 + Math.random() * 0.75,
          baseOpacity: 0.25 + Math.random() * 0.7,
          rotation: 0,
          angularVelocity: 0,
          phase: Math.random() * Math.PI * 2,
          windFactor: 0,
          color,
          life: 0,
          maxLife: 100,
        };
      }

      if (environment === 'natsu') {
        return {
          x: Math.random() * width,
          y: height * 0.25 + Math.random() * height * 0.72,
          vx: (Math.random() - 0.5) * 14 * depth,
          vy: (-4 - Math.random() * 12) * depth,
          size: (2.2 + Math.random() * 3.0) * depth,
          depth,
          opacity: 0.3 + Math.random() * 0.55,
          baseOpacity: 0.35 + Math.random() * 0.55,
          rotation: 0,
          angularVelocity: 0,
          phase: Math.random() * Math.PI * 2,
          windFactor: 0.3 + Math.random() * 0.5,
          color,
          life: Math.random() * 10,
          maxLife: 10 + Math.random() * 12,
        };
      }

      if (environment === 'engineer') {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 11 * depth,
          vy: (Math.random() - 0.5) * 9 * depth,
          size: (1.3 + Math.random() * 1.8) * depth,
          depth,
          opacity: 0.16 + Math.random() * 0.28,
          baseOpacity: 0.16 + Math.random() * 0.28,
          rotation: 0,
          angularVelocity: 0,
          phase: Math.random() * Math.PI * 2,
          windFactor: 0.1,
          color,
          life: 0,
          maxLife: 999,
        };
      }

      // Falling environments: haru (sakura), aki (maple), fuyu (snow)
      const isSnow = environment === 'fuyu';
      const isMaple = environment === 'aki';
      return {
        x: Math.random() * (width + 120) - 60,
        y: scatterY ? Math.random() * height : -20 - Math.random() * 80,
        vx: (isSnow ? -6 + Math.random() * 12 : -18 - Math.random() * 24) * depth,
        vy: (isSnow ? 18 + Math.random() * 28 : isMaple ? 26 + Math.random() * 32 : 22 + Math.random() * 28) * depth,
        size: (isSnow ? 1.8 + Math.random() * 2.8 : isMaple ? 5.5 + Math.random() * 4.5 : 4.2 + Math.random() * 4.2) * depth,
        depth,
        opacity: (isSnow ? 0.25 + Math.random() * 0.55 : 0.32 + Math.random() * 0.52) * Math.min(1, depth + 0.15),
        baseOpacity: (isSnow ? 0.25 + Math.random() * 0.55 : 0.35 + Math.random() * 0.5),
        rotation: Math.random() * Math.PI * 2,
        angularVelocity: (Math.random() - 0.5) * (isMaple ? 2.1 : 1.7),
        phase: Math.random() * Math.PI * 2,
        windFactor: 0.5 + Math.random() * 0.85,
        color,
        life: 0,
        maxLife: 100,
      };
    };

    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(true)
    );

    const onPointerMove = (e: PointerEvent) => {
      if (cap.isTouch) return;
      pointer.vx = Math.max(-25, Math.min(25, e.clientX - pointer.x));
      pointer.vy = Math.max(-25, Math.min(25, e.clientY - pointer.y));
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onVisibility = () => {
      tabHidden = document.hidden;
      if (!tabHidden) {
        lastTime = performance.now();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    const renderFrame = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      const dt = Math.min(rawDt, 0.05);
      lastTime = now;

      if (!tabHidden) {
        elapsed += dt;
        ctx.clearRect(0, 0, width, height);

        const isDark = document.documentElement.classList.contains('dark');
        // Gentle periodic wind gust envelope
        const windGust =
          Math.sin(elapsed * 0.32) * 14 +
          Math.max(0, Math.sin(elapsed * 0.14)) * 24;

        // Subtle connecting lines between nearby particles in Engineer mode
        if (environment === 'engineer') {
          ctx.lineWidth = 0.65;
          for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
              const dx = particles[i].x - particles[j].x;
              const dy = particles[i].y - particles[j].y;
              const distSq = dx * dx + dy * dy;
              if (distSq < 13500) {
                const alpha = (1 - distSq / 13500) * (isDark ? 0.14 : 0.1);
                ctx.strokeStyle = isDark
                  ? `rgba(57, 245, 138, ${alpha.toFixed(3)})`
                  : `rgba(8, 127, 91, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
              }
            }
          }
        }

        // Update & draw particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          if (!reducedMotion) {
            if (environment === 'himalayan') {
              p.phase += dt * (1.2 + p.depth);
              p.opacity = p.baseOpacity * (0.5 + 0.5 * Math.sin(p.phase));
            } else if (environment === 'natsu') {
              p.phase += dt * 1.8;
              p.x += (p.vx + Math.sin(p.phase) * 10 + windGust * 0.15) * dt;
              p.y += (p.vy + Math.cos(p.phase * 0.8) * 6) * dt;
              p.opacity = p.baseOpacity * (0.28 + 0.72 * Math.abs(Math.sin(p.phase * 0.7)));
              if (p.y < -20) p.y = height + 10;
              if (p.x < -20) p.x = width + 20;
              if (p.x > width + 20) p.x = -20;
            } else if (environment === 'engineer') {
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              if (p.x < 0) p.x = width;
              if (p.x > width) p.x = 0;
              if (p.y < 0) p.y = height;
              if (p.y > height) p.y = 0;
            } else {
              // Haru, Aki, Fuyu
              p.phase += dt * (1.6 + p.depth * 0.6);
              const sway = Math.sin(p.phase) * (environment === 'aki' ? 24 : 15) * p.depth;
              p.x += (p.vx + sway + windGust * p.windFactor * 0.45) * dt;
              p.y += p.vy * dt;
              p.rotation += p.angularVelocity * dt;

              // Gentle cursor deflection
              if (pointer.active && !cap.isTouch) {
                const dx = p.x - pointer.x;
                const dy = p.y - pointer.y;
                const distSq = dx * dx + dy * dy;
                if (distSq < 16900 && distSq > 4) {
                  const dist = Math.sqrt(distSq);
                  const push = ((130 - dist) / 130) * 42 * dt;
                  p.x += (dx / dist) * push + pointer.vx * 0.04;
                  p.y += (dy / dist) * push * 0.5;
                }
              }

              if (p.y > height + 30 || p.x < -90 || p.x > width + 90) {
                const next = createParticle(false);
                if (p.x < -90) next.x = width + 20;
                particles[i] = next;
                continue;
              }
            }
          }

          // Render particle shape
          ctx.save();
          ctx.globalAlpha = isDark ? p.opacity : p.opacity * 0.72;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          if (environment === 'haru') {
            ctx.fillStyle = p.color;
            drawSakuraPetal(ctx, p.size, p.phase);
          } else if (environment === 'aki') {
            ctx.fillStyle = p.color;
            drawMapleLeaf(ctx, p.size, p.phase);
          } else if (environment === 'natsu') {
            const glow = ctx.createRadialGradient(0, 0, 0.2, 0, 0, p.size * 3.2);
            glow.addColorStop(0, p.color);
            glow.addColorStop(0.4, `${p.color}66`);
            glow.addColorStop(1, 'transparent');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 3.2, 0, Math.PI * 2);
            ctx.fill();
          } else if (environment === 'fuyu') {
            const flake = ctx.createRadialGradient(0, 0, 0.1, 0, 0, p.size * 1.4);
            flake.addColorStop(0, p.color);
            flake.addColorStop(1, 'transparent');
            ctx.fillStyle = flake;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else if (environment === 'himalayan') {
            ctx.fillStyle = isDark ? p.color : '#2F5597';
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = isDark ? p.color : '#087F5B';
            ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
          }

          ctx.restore();
        }

        // Occasional Shooting Stars in Himalayan Escape
        if (environment === 'himalayan' && !reducedMotion && isDark) {
          if (!shootingStar && elapsed >= nextMeteorAt) {
            shootingStar = {
              x: width * (0.25 + Math.random() * 0.65),
              y: height * (0.04 + Math.random() * 0.24),
              vx: -380 - Math.random() * 180,
              vy: 150 + Math.random() * 90,
              length: 90 + Math.random() * 65,
              life: 0,
              maxLife: 0.95,
            };
            nextMeteorAt = elapsed + 6 + Math.random() * 8;
          }

          if (shootingStar) {
            shootingStar.life += dt;
            shootingStar.x += shootingStar.vx * dt;
            shootingStar.y += shootingStar.vy * dt;

            const progress = shootingStar.life / shootingStar.maxLife;
            const alpha = Math.sin(progress * Math.PI) * 0.9;
            const mag = Math.hypot(shootingStar.vx, shootingStar.vy);
            const tx = shootingStar.x - (shootingStar.vx / mag) * shootingStar.length;
            const ty = shootingStar.y - (shootingStar.vy / mag) * shootingStar.length;

            const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tx, ty);
            grad.addColorStop(0, `rgba(210, 250, 255, ${alpha.toFixed(3)})`);
            grad.addColorStop(1, 'rgba(108, 229, 232, 0)');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(shootingStar.x, shootingStar.y);
            ctx.lineTo(tx, ty);
            ctx.stroke();

            if (shootingStar.life >= shootingStar.maxLife) {
              shootingStar = null;
            }
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());
    if (!reducedMotion) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [environment, enabled, intensity, reducedMotion, cap.maxDpr, cap.particleBudgetScale, cap.isTouch]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] h-full w-full"
    />
  );
};
