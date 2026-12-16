import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollReveals() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elements = gsap.utils.toArray('[data-reveal]');

  if (prefersReducedMotion || elements.length === 0) {
    gsap.set(elements, { opacity: 1, y: 0 });
    return () => {};
  }

  const triggers = elements.map((el) => {
    const anim = gsap.fromTo(
      el,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      }
    );
    return anim;
  });

  return () => {
    triggers.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
  };
}
