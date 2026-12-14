import React from 'react';
import { useExperience } from './ExperienceProvider';
import { ParallaxLandscape } from './ParallaxLandscape';
import { ParticleCanvas } from './ParticleCanvas';

export const AmbientBackground: React.FC = () => {
  const {
    effectiveEnvironment,
    particlesEnabled,
    particleIntensity,
    parallaxEnabled,
    focusMode,
    reducedMotion,
  } = useExperience();

  if (focusMode) {
    return null;
  }

  return (
    <>
      <ParallaxLandscape
        environment={effectiveEnvironment}
        parallaxEnabled={parallaxEnabled}
        reducedMotion={reducedMotion}
      />
      <ParticleCanvas
        environment={effectiveEnvironment}
        enabled={particlesEnabled}
        intensity={particleIntensity}
        reducedMotion={reducedMotion}
      />
    </>
  );
};
