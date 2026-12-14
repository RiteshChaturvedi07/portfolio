import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  analyserRef: React.RefObject<AnalyserNode | null>;
  isPlaying: boolean;
  accentColor: string;
  reducedMotion?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Genuine Web Audio AnalyserNode frequency bar visualizer.
 * - Reads real FFT frequency data via getByteFrequencyData when audio is playing.
 * - Stops animation and rests on a quiet flat baseline when paused (never fakes movement).
 * - Renders a gentle static indicator when reduced motion is enabled.
 */
export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  analyserRef,
  isPlaying,
  accentColor,
  reducedMotion = false,
  compact = false,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const barCount = compact ? 8 : 20;
  const width = compact ? 42 : 272;
  const height = compact ? 18 : 34;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const drawBars = (levels: number[], active: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const gap = compact ? 2.5 : 4;
      const barWidth = (width - gap * (barCount - 1)) / barCount;

      for (let i = 0; i < barCount; i++) {
        const level = levels[i] ?? 0;
        const barH = Math.max(2, level * (height - 4));
        const x = i * (barWidth + gap);
        const y = height - barH;

        ctx.fillStyle = accentColor;
        ctx.globalAlpha = active ? 0.45 + level * 0.55 : 0.22;

        const radius = Math.min(barWidth / 2, barH / 2, 2);
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, radius);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    // Idle baseline when paused — zero fake motion
    if (!isPlaying) {
      drawBars(new Array(barCount).fill(0), false);
      return;
    }

    // Calm static readout when reduced motion is preferred
    if (reducedMotion) {
      const staticProfile = Array.from({ length: barCount }, (_, i) => {
        const mid = (barCount - 1) / 2;
        const dist = Math.abs(i - mid) / Math.max(1, mid);
        return 0.24 + (1 - dist) * 0.4;
      });
      drawBars(staticProfile, true);
      return;
    }

    let rafId = 0;
    const smoothed = new Array<number>(barCount).fill(0);
    let dataArray: Uint8Array<ArrayBuffer> | null = null;

    const render = () => {
      const analyser = analyserRef.current;
      if (analyser) {
        if (!dataArray || dataArray.length !== analyser.frequencyBinCount) {
          dataArray = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
        }
        analyser.getByteFrequencyData(dataArray);

        // Map lower/mid audible frequency bins across bars
        const usableBins = Math.max(1, Math.floor(dataArray.length * 0.8));
        for (let i = 0; i < barCount; i++) {
          const binIdx = Math.min(
            usableBins - 1,
            Math.floor((i / barCount) * usableBins)
          );
          // Boost delicate ambient levels slightly so gentle pads read clearly
          const raw = dataArray[binIdx] / 255;
          const target = Math.min(1, Math.pow(raw, 0.72) * 1.15);
          smoothed[i] += (target - smoothed[i]) * 0.25;
        }
        drawBars(smoothed, true);
      } else {
        drawBars(new Array(barCount).fill(0), false);
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [analyserRef, isPlaying, accentColor, reducedMotion, compact, barCount, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-hidden="true"
      className={`block ${className}`}
      style={{ width, height }}
    />
  );
};
