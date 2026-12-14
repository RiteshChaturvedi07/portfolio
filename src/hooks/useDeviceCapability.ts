import { useEffect, useState } from 'react';

export interface DeviceCapability {
  isTouch: boolean;
  isMobileViewport: boolean;
  isLowPower: boolean;
  particleBudgetScale: number;
  maxDpr: number;
}

export function useDeviceCapability(): DeviceCapability {
  const [cap, setCap] = useState<DeviceCapability>(() => computeCapability());

  useEffect(() => {
    const onResize = () => setCap(computeCapability());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return cap;
}

function computeCapability(): DeviceCapability {
  if (typeof window === 'undefined') {
    return {
      isTouch: false,
      isMobileViewport: false,
      isLowPower: false,
      particleBudgetScale: 1,
      maxDpr: 2,
    };
  }

  const isTouch =
    window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
  const isMobileViewport = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
  const isLowPower = cores <= 2 || mem <= 2;

  let particleBudgetScale = 1;
  if (isLowPower) particleBudgetScale = 0.4;
  else if (isMobileViewport) particleBudgetScale = 0.55;
  else if (window.innerWidth < 1100) particleBudgetScale = 0.78;

  return {
    isTouch,
    isMobileViewport,
    isLowPower,
    particleBudgetScale,
    maxDpr: isLowPower || isMobileViewport ? 1.5 : 2,
  };
}
