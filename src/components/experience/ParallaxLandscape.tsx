import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { EnvironmentId } from './environments';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';

interface ParallaxLandscapeProps {
  environment: EnvironmentId;
  parallaxEnabled: boolean;
  reducedMotion: boolean;
}

export const ParallaxLandscape: React.FC<ParallaxLandscapeProps> = ({
  environment,
  parallaxEnabled,
  reducedMotion,
}) => {
  const cap = useDeviceCapability();
  const [offset, setOffset] = useState({ mx: 0, my: 0, scrollRatio: 0 });

  const allowParallax = parallaxEnabled && !reducedMotion;

  useEffect(() => {
    if (!allowParallax) {
      setOffset({ mx: 0, my: 0, scrollRatio: 0 });
      return;
    }

    let rafId = 0;
    let targetMx = 0;
    let targetMy = 0;
    let scrollRatio = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (cap.isTouch) return;
      targetMx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMy = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      scrollRatio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };

    onScroll();

    const tick = () => {
      setOffset((prev) => {
        const nextMx = prev.mx + (targetMx - prev.mx) * 0.08;
        const nextMy = prev.my + (targetMy - prev.my) * 0.08;
        const nextSr = prev.scrollRatio + (scrollRatio - prev.scrollRatio) * 0.1;
        if (
          Math.abs(nextMx - prev.mx) < 0.0005 &&
          Math.abs(nextMy - prev.my) < 0.0005 &&
          Math.abs(nextSr - prev.scrollRatio) < 0.0005
        ) {
          return prev;
        }
        return { mx: nextMx, my: nextMy, scrollRatio: nextSr };
      });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, [allowParallax, cap.isTouch]);

  // Smooth depth transform helpers (compositor-only translate3d)
  const farStyle = {
    transform: `translate3d(${(-offset.mx * 8).toFixed(1)}px, ${(
      -offset.my * 5 +
      offset.scrollRatio * 18
    ).toFixed(1)}px, 0)`,
  };
  const midStyle = {
    transform: `translate3d(${(-offset.mx * 16).toFixed(1)}px, ${(
      -offset.my * 9 +
      offset.scrollRatio * 34
    ).toFixed(1)}px, 0)`,
  };
  const nearStyle = {
    transform: `translate3d(${(-offset.mx * 26).toFixed(1)}px, ${(
      -offset.my * 12 +
      offset.scrollRatio * 48
    ).toFixed(1)}px, 0)`,
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {environment === 'engineer' && (
          <motion.div
            key="env-engineer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="absolute inset-0"
          >
            {/* Subtle ambient emerald top glow */}
            <div
              style={farStyle}
              className="absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]"
            >
              <div className="h-full w-full rounded-full bg-[var(--accent)]" />
            </div>
            {/* Restrained circuit lines along bottom corners */}
            <svg
              style={midStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full opacity-[0.14] dark:opacity-[0.18]"
              fill="none"
            >
              <path
                d="M0 780H220L270 730H430M1440 760H1180L1120 700H960M110 900V830L155 785M1310 900V815L1255 760"
                stroke="var(--accent)"
                strokeWidth="1.1"
              />
              <circle cx="430" cy="730" r="3" fill="var(--accent)" />
              <circle cx="960" cy="700" r="3" fill="var(--accent)" />
              <circle cx="155" cy="785" r="2.5" fill="var(--accent-secondary)" />
              <circle cx="1255" cy="760" r="2.5" fill="var(--accent-secondary)" />
            </svg>
          </motion.div>
        )}

        {environment === 'haru' && (
          <motion.div
            key="env-haru"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="absolute inset-0"
          >
            {/* Atmospheric twilight plum / spring sky */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#130B1B] via-[#261434] to-[#3B1E45] dark:opacity-100 opacity-0 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FBF3F6] via-[#F4E3EC] to-[#E9CFE0] dark:opacity-0 opacity-100 transition-opacity duration-500" />

            {/* Celestial Glowing Moon */}
            <div style={farStyle} className="absolute right-[12%] top-[10%]">
              <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-full bg-gradient-to-br from-[#FFF4F8] via-[#FAD7E5] to-[#DFB0D2] opacity-85 shadow-[0_0_90px_rgba(245,155,184,0.5)] dark:opacity-90 opacity-60" />
            </div>

            {/* Distant Purple Mountain Ridges & Japanese Pagoda Silhouette */}
            <svg
              style={farStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 640 L180 540 L340 595 L560 475 L760 565 L980 485 L1210 560 L1440 490 L1440 900 L0 900 Z"
                className="fill-[#2C183D]/70 dark:fill-[#2C183D]/85 fill-[#D9B9CE]/65"
              />
            </svg>

            {/* Midground Mountains + Japanese Torii & Pagoda Silhouette */}
            <svg
              style={midStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 715 L220 625 L430 675 L690 585 L940 660 L1180 605 L1440 670 L1440 900 L0 900 Z"
                className="fill-[#1D1029]/85 dark:fill-[#1D1029]/90 fill-[#C79DBB]/65"
              />
              {/* Distant Torii Gate silhouette on left ridge */}
              <g className="fill-[#150B20] dark:fill-[#150B20] fill-[#946487]" transform="translate(215 588) scale(0.85)">
                <path d="M0 8 Q46 -4 92 8 L88 15 Q46 5 4 15 Z" />
                <rect x="10" y="21" width="72" height="5" />
                <rect x="20" y="13" width="7" height="54" />
                <rect x="65" y="13" width="7" height="54" />
                <rect x="43" y="12" width="6" height="12" />
              </g>
              {/* Distant Pagoda silhouette on right hill */}
              <g className="fill-[#150B20] dark:fill-[#150B20] fill-[#946487]" transform="translate(1152 554) scale(0.75)">
                <rect x="29" y="0" width="2" height="14" />
                <path d="M10 22 L30 12 L50 22 Z" />
                <rect x="18" y="22" width="24" height="10" />
                <path d="M5 38 L30 28 L55 38 Z" />
                <rect x="14" y="38" width="32" height="12" />
                <path d="M0 56 L30 45 L60 56 Z" />
                <rect x="10" y="56" width="40" height="22" />
              </g>
            </svg>

            {/* Foreground Sakura Canopy Silhouettes */}
            <svg
              style={nearStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M-30 110 C110 130, 210 80, 320 155 C235 150, 140 165, -30 185 Z"
                className="fill-[#13091C]/80 dark:fill-[#13091C]/85 fill-[#B782A6]/50"
              />
              <circle cx="95" cy="110" r="52" className="fill-[#F59BB8]/20" />
              <circle cx="190" cy="128" r="44" className="fill-[#FFB7CE]/18" />
              <circle cx="285" cy="148" r="32" className="fill-[#F59BB8]/15" />

              <path
                d="M1470 145 C1320 160, 1210 115, 1110 185 C1205 182, 1300 200, 1470 225 Z"
                className="fill-[#13091C]/75 dark:fill-[#13091C]/80 fill-[#B782A6]/45"
              />
              <circle cx="1325" cy="155" r="54" className="fill-[#F59BB8]/18" />
              <circle cx="1225" cy="172" r="38" className="fill-[#FFB7CE]/16" />
            </svg>
          </motion.div>
        )}

        {environment === 'natsu' && (
          <motion.div
            key="env-natsu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#061411] via-[#0E2720] to-[#173D30] dark:opacity-100 opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#F1F8F4] via-[#E2F0E7] to-[#D1E7DA] dark:opacity-0 opacity-100" />

            {/* Warm atmospheric sun-dusk glow & soft summer clouds */}
            <div
              style={farStyle}
              className="absolute left-[18%] top-[12%] h-64 w-64 rounded-full bg-[#E7D56B]/18 blur-[90px]"
            />
            <svg
              style={farStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              {/* Soft stylized drifting clouds */}
              <g className="fill-[#76F0A3]/10 dark:fill-[#76F0A3]/10 fill-[#5FA87D]/18">
                <ellipse cx="320" cy="165" rx="140" ry="26" />
                <ellipse cx="380" cy="150" rx="95" ry="22" />
                <ellipse cx="1090" cy="195" rx="165" ry="28" />
                <ellipse cx="1015" cy="180" rx="100" ry="22" />
              </g>
              {/* Deep green mountain ridges */}
              <path
                d="M0 620 Q240 480 480 570 T960 530 T1440 580 L1440 900 L0 900 Z"
                className="fill-[#103025]/80 dark:fill-[#103025]/85 fill-[#A9CEB8]/65"
              />
            </svg>

            {/* Midground Forest Silhouette */}
            <svg
              style={midStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 725 L140 655 L260 695 L420 635 L620 700 L820 645 L1040 695 L1260 635 L1440 685 L1440 900 L0 900 Z"
                className="fill-[#0A2018]/90 dark:fill-[#0A2018]/92 fill-[#89B89D]/65"
              />
              {/* Soft tranquil water shimmer line */}
              <rect x="0" y="820" width="1440" height="80" className="fill-[#76F0A3]/8" />
            </svg>
          </motion.div>
        )}

        {environment === 'aki' && (
          <motion.div
            key="env-aki"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#170B08] via-[#2F150D] to-[#4F2314] dark:opacity-100 opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FCF5EF] via-[#F6E7DB] to-[#EBD3C1] dark:opacity-0 opacity-100" />

            {/* Warm Autumn Sunset Orb */}
            <div style={farStyle} className="absolute left-1/2 top-[16%] -translate-x-1/2">
              <div className="h-44 w-44 rounded-full bg-gradient-to-b from-[#FFD199] via-[#F7924F] to-[#C9382B] opacity-40 blur-[26px]" />
            </div>

            {/* Layered Autumn Mountains */}
            <svg
              style={farStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 640 L210 530 L420 595 L680 485 L940 575 L1220 500 L1440 565 L1440 900 L0 900 Z"
                className="fill-[#3D1A10]/80 dark:fill-[#3D1A10]/85 fill-[#DDB69E]/65"
              />
            </svg>

            <svg
              style={midStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 735 L250 645 L510 700 L790 615 L1080 685 L1320 630 L1440 670 L1440 900 L0 900 Z"
                className="fill-[#240F0A]/90 dark:fill-[#240F0A]/92 fill-[#C69378]/65"
              />
            </svg>

            {/* Foreground Maple Foliage Framing */}
            <svg
              style={nearStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <circle cx="40" cy="140" r="85" className="fill-[#C9382B]/22" />
              <circle cx="140" cy="105" r="55" className="fill-[#F7924F]/18" />
              <circle cx="1400" cy="160" r="90" className="fill-[#C9382B]/20" />
              <circle cx="1290" cy="125" r="52" className="fill-[#F4C152]/16" />
            </svg>
          </motion.div>
        )}

        {environment === 'fuyu' && (
          <motion.div
            key="env-fuyu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#060D18] via-[#0E1E33] to-[#172F4B] dark:opacity-100 opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#F2F7FC] via-[#E6EFF8] to-[#D6E4F2] dark:opacity-0 opacity-100" />

            {/* Crisp Winter Moon */}
            <div style={farStyle} className="absolute right-[16%] top-[11%]">
              <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#D8F0FF] to-[#82D4FA] opacity-85 shadow-[0_0_85px_rgba(130,212,250,0.45)]" />
            </div>

            {/* Snow-Capped Mountain Silhouettes */}
            <svg
              style={farStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 640 L200 500 L380 580 L610 445 L840 565 L1080 465 L1290 555 L1440 495 L1440 900 L0 900 Z"
                className="fill-[#132842]/80 dark:fill-[#132842]/85 fill-[#B4CBE0]/70"
              />
              {/* Subtle Moonlit Snow Ridge Highlights */}
              <path
                d="M200 500 L255 524 L220 532 L175 520 Z M610 445 L678 480 L630 486 L574 475 Z M1080 465 L1140 496 L1095 500 L1048 486 Z"
                className="fill-[#D6F2FF]/35 dark:fill-[#D6F2FF]/35 fill-white/70"
              />
            </svg>

            <svg
              style={midStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 735 L270 635 L520 700 L820 610 L1130 690 L1440 620 L1440 900 L0 900 Z"
                className="fill-[#0B1728]/90 dark:fill-[#0B1728]/92 fill-[#99B5CF]/65"
              />
            </svg>

            {/* Gentle Winter Ground Fog */}
            <div
              style={nearStyle}
              className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#82D4FA]/18 via-[#82D4FA]/6 to-transparent blur-xl"
            />
          </motion.div>
        )}

        {environment === 'himalayan' && (
          <motion.div
            key="env-himalayan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75 }}
            className="absolute inset-0"
          >
            {/* Deep Midnight Himalayan Sky */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#030712] via-[#091529] to-[#132845] dark:opacity-100 opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#EFF4FA] via-[#E1EAF5] to-[#D1DFEE] dark:opacity-0 opacity-100" />

            {/* Subtle Diagonal Milky Way Nebula Atmosphere */}
            <div
              style={farStyle}
              className="absolute -left-24 top-[-12%] h-[540px] w-[140%] -rotate-12 bg-gradient-to-r from-transparent via-[#6CE5E8]/10 to-transparent blur-[70px]"
            />

            {/* Silver Alpine Moon */}
            <div style={farStyle} className="absolute right-[14%] top-[9%]">
              <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#C8FAFC] to-[#8CA8FF] opacity-85 shadow-[0_0_95px_rgba(108,229,232,0.45)]" />
            </div>

            {/* Distant Majestic Himalayan Peaks with Moonlight Ridges */}
            <svg
              style={farStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 645 L145 485 L265 565 L445 395 L590 520 L745 355 L920 515 L1095 405 L1255 525 L1440 430 L1440 900 L0 900 Z"
                className="fill-[#0D1E38]/85 dark:fill-[#0D1E38]/88 fill-[#AEBFD4]/70"
              />
              {/* Moonlit Himalayan Snow Ridges */}
              <path
                d="M445 395 L505 448 L466 444 L435 456 L402 440 Z M745 355 L818 422 L772 416 L732 435 L690 412 Z M1095 405 L1158 456 L1116 452 L1070 462 L1046 446 Z"
                className="fill-[#C8FAFC]/30 dark:fill-[#C8FAFC]/30 fill-white/75"
              />
            </svg>

            {/* Midground Alpine Range */}
            <svg
              style={midStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 720 L195 595 L380 675 L615 555 L860 660 L1115 565 L1335 655 L1440 610 L1440 900 L0 900 Z"
                className="fill-[#081326]/92 dark:fill-[#081326]/94 fill-[#92A9C4]/68"
              />
            </svg>

            {/* Foreground Ridge + Slowly Moving Valley Fog */}
            <svg
              style={nearStyle}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMax slice"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M0 805 L290 725 L590 785 L920 715 L1240 780 L1440 735 L1440 900 L0 900 Z"
                className="fill-[#040A16]/95 dark:fill-[#040A16]/95 fill-[#7C95B3]/60"
              />
            </svg>
            <div
              style={nearStyle}
              className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#6CE5E8]/16 via-[#8CA8FF]/6 to-transparent blur-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
