import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

const STAGES = [
  'Loading engineering profile',
  'Connecting project archive',
  'Initializing experience',
  'Ready',
];

export const CinematicLoader: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.sessionStorage.getItem('rc-intro-seen') === '1') return false;
    return true;
  });
  const [stageIdx, setStageIdx] = useState(0);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    if (!visible || prefersReduced) {
      setVisible(false);
      return;
    }

    const t1 = window.setTimeout(() => {
      setStageIdx(1);
      setProgress(48);
    }, 280);
    const t2 = window.setTimeout(() => {
      setStageIdx(2);
      setProgress(82);
    }, 620);
    const t3 = window.setTimeout(() => {
      setStageIdx(3);
      setProgress(100);
    }, 940);
    const t4 = window.setTimeout(() => {
      window.sessionStorage.setItem('rc-intro-seen', '1');
      setVisible(false);
    }, 1220);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050807] text-[#F2F5F3]"
          aria-live="polite"
        >
          <div className="relative flex flex-col items-center gap-6 px-6">
            <svg width="88" height="88" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <motion.rect
                x="3"
                y="3"
                width="58"
                height="58"
                rx="10"
                stroke="#20362A"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
              />
              <motion.path
                d="M17 45V19H28.5C33 19 36 21.8 36 26C36 30.2 33 33 28.5 33H22.5L34.5 45"
                stroke="#F2F5F3"
                strokeWidth="3.5"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.1, ease: 'easeInOut' }}
              />
              <motion.path
                d="M49 23.5C46.5 20.5 42.5 19.5 39 21.5C35.5 23.5 34.5 27.5 34.5 32C34.5 36.5 35.5 40.5 39 42.5C42.5 44.5 46.5 43.5 49 40.5"
                stroke="#39F58A"
                strokeWidth="3.3"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.22, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="49"
                cy="23.5"
                r="2.6"
                fill="#39F58A"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6 }}
              />
            </svg>

            <div className="w-64 space-y-2.5 text-center">
              <div className="flex items-center justify-between font-mono text-xs tracking-wider text-[#A0AEA6]">
                <span>RC · Initializing</span>
                <span className="tabular-nums text-[#39F58A]">{progress}%</span>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-[#18261E]">
                <motion.div
                  className="h-full bg-[#39F58A]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progress / 100 }}
                  style={{ transformOrigin: 'left center' }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                />
              </div>
              <p className="font-mono text-xs text-[#63736A]">{STAGES[stageIdx]}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
