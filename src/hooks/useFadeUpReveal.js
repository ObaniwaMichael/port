import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_SELECTORS = 'h1, h2, h3, h4, h5, h6, p';

/**
 * Animates headers and body text with a fade-up effect when they enter the viewport.
 * @param {React.RefObject} containerRef - Ref to the container element (e.g. main content wrapper)
 * @param {Object} options - Optional: { selectors, y, duration, stagger, start, extraSelectors }
 */
export function useFadeUpReveal(containerRef, options = {}) {
  const {
    selectors = DEFAULT_SELECTORS,
    y = 36,
    duration = 0.6,
    stagger = 0.08,
    start = 'top 88%',
    extraSelectors = '',
  } = options;

  const triggersRef = useRef([]);

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const combinedSelectors = extraSelectors
      ? `${selectors}, ${extraSelectors}`
      : selectors;
    const elements = container.querySelectorAll(combinedSelectors);
    if (!elements.length) return;

    triggersRef.current = [];

    elements.forEach((el, i) => {
      gsap.set(el, { opacity: 0, y });
      const st = ScrollTrigger.create({
        trigger: el,
        start,
        once: true,
        onEnter: () => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration,
            delay: stagger * Math.min(i, 6),
            ease: 'power3.out',
          });
        },
      });
      triggersRef.current.push(st);
    });

    ScrollTrigger.refresh();

    return () => {
      triggersRef.current.forEach((t) => t.kill());
      triggersRef.current = [];
      gsap.set(elements, { clearProps: 'opacity,y' });
    };
  }, [containerRef, selectors, extraSelectors, y, duration, stagger, start]);
}
