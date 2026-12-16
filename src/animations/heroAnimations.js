import gsap from 'gsap';

export function runHeroEntrance(containerEl) {
  if (!containerEl) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = containerEl.querySelectorAll('[data-hero-stagger]');

  if (prefersReducedMotion) {
    gsap.set(targets, { opacity: 1, y: 0 });
    return null;
  }

  const tl = gsap.timeline();
  tl.fromTo(
    targets,
    { opacity: 0, y: 26 },
    {
      opacity: 1,
      y: 0,
      duration: 0.85,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform',
    }
  );

  return tl;
}
