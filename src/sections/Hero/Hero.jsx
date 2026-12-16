import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { PERSONAL } from '../../data/personal';
import MaskReveal from '../../components/MaskReveal/MaskReveal';
import { runHeroEntrance } from '../../animations/heroAnimations';
import './Hero.css';

export default function Hero({ onFaceHoverChange, onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const tl = runHeroEntrance(sectionRef.current);
    return () => tl?.kill();
  }, []);

  const scrollToAbout = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('about');
    } else {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" ref={sectionRef} className="hero">
      {/* FULL-BLEED VERSION A: ORIGINAL LANDSCAPE PORTRAIT */}
      <img
        src="/images/hero-original.jpg"
        alt="Kamal Sharma — The Developer Behind The Mask"
        className="hero__portrait-base"
        width={1024}
        height={576}
        decoding="async"
        fetchPriority="high"
      />

      {/* ENORMOUS ANIMATED TYPOGRAPHY BEHIND FOREGROUND PORTRAIT */}
      <div className="hero__layer-marquee" aria-hidden="true">
        <div className="hero__marquee-row hero__marquee-row--top">
          <span className="hero__marquee-text hero__marquee-text--red">
            KAMAL SHARMA &bull; KAMAL SHARMA &bull;
          </span>
          <span className="hero__marquee-text hero__marquee-text--red">
            KAMAL SHARMA &bull; KAMAL SHARMA &bull;
          </span>
        </div>
        <div className="hero__marquee-row hero__marquee-row--bottom">
          <span className="hero__marquee-text hero__marquee-text--muted">
            THE DEVELOPER BEHIND THE MASK &bull;
          </span>
          <span className="hero__marquee-text hero__marquee-text--muted">
            THE DEVELOPER BEHIND THE MASK &bull;
          </span>
        </div>
      </div>

      {/* FOREGROUND CUTOUT SO KAMAL SITS ABOVE THE MARQUEE */}
      <img
        src="/images/hero-foreground-cutout.png"
        alt=""
        aria-hidden="true"
        className="hero__portrait-fg"
        width={1024}
        height={576}
      />

      {/* FULL-BLEED INTERACTIVE MONEY HEIST CANVAS REVEAL */}
      <MaskReveal onFaceHoverChange={onFaceHoverChange} />

      <div className="hero__vignette" aria-hidden="true" />

      {/* LEFT & RIGHT EDITORIAL PANELS */}
      <div className="container hero__hud">
        <div className="hero__panel" data-hero-stagger>
          <span className="hero__index-label">01 / THE DEVELOPER</span>
          <h1 className="hero__name">{PERSONAL.name}</h1>
          <p className="hero__role-sub">{PERSONAL.subtitle}</p>
          <p className="hero__bio">{PERSONAL.heroIntro}</p>
          <div className="hero__meta-row">
            <span>
              LOCATION: <strong>INDIA</strong>
            </span>
            <span>
              STATUS: <strong>{PERSONAL.status}</strong>
            </span>
          </div>
        </div>

        <div className="hero__panel hero__panel--right" data-hero-stagger>
          <span className="hero__index-label">02 / THE SPECIALTIES</span>
          <ul className="hero__specialties">
            {PERSONAL.specialties.map((spec) => (
              <li key={spec} className="hero__specialty-item">
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* BOTTOM CENTER INTERACTION INDICATOR */}
      <div className="hero__bottom" data-hero-stagger>
        <div className="hero__mask-hint" aria-hidden="true">
          <span className="hero__mask-dot" />
          <span>HOVER / DRAG OVER FACE TO REVEAL MASK</span>
        </div>
        <a href="#about" onClick={scrollToAbout} className="hero__scroll-link">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={13} className="hero__scroll-arrow" />
        </a>
      </div>
    </section>
  );
}
