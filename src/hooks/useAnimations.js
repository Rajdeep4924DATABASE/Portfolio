import { useEffect, useRef, useState } from 'react';

/**
 * Returns [ref, isVisible] — attaches an IntersectionObserver to ref.
 * Once the element scrolls into view, isVisible becomes true (one-shot by default).
 */
export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (!options.repeat) observer.disconnect(); // one-shot
        } else if (options.repeat) {
          setIsVisible(false);
        }
      },
      { threshold: options.threshold ?? 0.15, rootMargin: options.rootMargin ?? '0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
};

/**
 * Animates a number from 0 → target when triggered.
 */
export const useCountUp = (target, duration = 1200, triggered = false) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    const numericTarget = parseFloat(target);
    if (isNaN(numericTarget)) { setValue(target); return; }

    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(Math.floor(eased * numericTarget));
      if (progress < 1) requestAnimationFrame(step);
      else setValue(numericTarget);
    };
    requestAnimationFrame(step);
  }, [triggered, target, duration]);

  return value;
};
