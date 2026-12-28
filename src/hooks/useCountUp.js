import { useState, useEffect, useRef } from 'react';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Animate a number from 0 → target with ease-out over `duration` ms.
 * Runs once when `start` flips to true.
 * Respects prefers-reduced-motion — shows final value immediately.
 *
 * @param {number}  target   The final number
 * @param {boolean} start    Whether to begin the animation
 * @param {number}  duration Animation length in ms (default 2000)
 * @returns {number} Current displayed value
 */
export default function useCountUp(target, start, duration = 2000) {
  // If reduced motion is on, skip straight to the final value
  const skipAnimation = prefersReducedMotion();
  const [value, setValue] = useState(skipAnimation && start ? target : 0);
  const rafRef = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!start || hasRun.current || skipAnimation) return;
    hasRun.current = true;

    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [start, target, duration, skipAnimation]);

  // When reduced-motion user and start becomes true, return target directly
  if (skipAnimation && start) return target;

  return value;
}
