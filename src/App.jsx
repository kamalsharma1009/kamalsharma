import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar/Navbar';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Projects from './sections/Projects/Projects';
import Skills from './sections/Skills/Skills';
import Experience from './sections/Experience/Experience';
import Contact from './sections/Contact/Contact';
import { initScrollReveals } from './animations/scrollAnimations';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isFaceActive, setIsFaceActive] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 921px) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis = null;
    let rafTick = null;

    if (isDesktop && !prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      rafTick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(rafTick);
      gsap.ticker.lagSmoothing(0);
    }

    const cleanupReveals = initScrollReveals();

    return () => {
      cleanupReveals();
      if (rafTick) gsap.ticker.remove(rafTick);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -58 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor isFaceActive={isFaceActive} />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero onFaceHoverChange={setIsFaceActive} onNavigate={handleNavigate} />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
