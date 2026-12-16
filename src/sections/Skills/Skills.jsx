import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NEWSPAPER_META, NEWSPAPER_PAGES } from '../../data/skills';
import dossierImg from '../../assets/images/kamal-dossier.webp';
import './Skills.css';

export default function Skills() {
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showStamp, setShowStamp] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const stampTimerRef = useRef(null);

  const currentPage = NEWSPAPER_PAGES[pageIndex];
  const totalPages = NEWSPAPER_PAGES.length;

  const triggerStamp = useCallback(() => {
    setShowStamp(true);
    if (stampTimerRef.current) clearTimeout(stampTimerRef.current);
    stampTimerRef.current = setTimeout(() => setShowStamp(false), 380);
  }, []);

  const goToPage = useCallback(
    (nextIdx) => {
      const normalized = ((nextIdx % totalPages) + totalPages) % totalPages;
      if (normalized === pageIndex) return;
      setDirection(nextIdx > pageIndex ? 1 : -1);
      setPageIndex(normalized);
      triggerStamp();
    },
    [pageIndex, totalPages, triggerStamp]
  );

  // Auto-advance slideshow over time (pauses on hover, hidden tab, or reduced motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = setInterval(() => {
      if (document.hidden) return;
      setDirection(1);
      setPageIndex((prev) => (prev + 1) % totalPages);
      triggerStamp();
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused, pageIndex, totalPages, triggerStamp]);

  useEffect(() => {
    return () => {
      if (stampTimerRef.current) clearTimeout(stampTimerRef.current);
    };
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToPage(pageIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPage(pageIndex - 1);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goToPage(pageIndex + 1);
      else goToPage(pageIndex - 1);
    }
  };

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 48 : -48,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -48 : 48,
      opacity: 0,
    }),
  };

  return (
    <section
      id="skills"
      className="skills-newspaper-section"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="The Technical Times — 4-page interactive skills newspaper"
    >
      <div className="container">
        <div
          className="newspaper-shell"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="newspaper">
            <AnimatePresence>
              {showStamp && (
                <motion.div
                  className="newspaper__stamp-flash"
                  initial={{ opacity: 0, scale: 1.18 }}
                  animate={{ opacity: 0.92, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.22 }}
                  aria-hidden="true"
                >
                  CLASSIFIED
                </motion.div>
              )}
            </AnimatePresence>

            <div className="newspaper__inner">
              {/* MASTHEAD */}
              <header className="newspaper__masthead">
                <div className="newspaper__kicker">{NEWSPAPER_META.kicker}</div>
                <h2 className="newspaper__title">{NEWSPAPER_META.title}</h2>
                <div className="newspaper__edition-bar">
                  <span>{NEWSPAPER_META.edition}</span>
                  <span>{NEWSPAPER_META.date}</span>
                  <span>{NEWSPAPER_META.classification}</span>
                </div>
              </header>

              {/* SLIDESHOW STAGE */}
              <div className="newspaper__stage">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentPage.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="newspaper__page-head">
                      <h3 className="newspaper__headline">{currentPage.headline}</h3>
                      <span className="newspaper__page-code">{currentPage.code}</span>
                    </div>

                    <p className="newspaper__subheading">{currentPage.subheading}</p>

                    {currentPage.id === 'page-01' ? (
                      <div className="page1-grid">
                        <div>
                          <p className="page1-intro">{currentPage.intro}</p>

                          <div className="page1-domains">
                            {currentPage.domains.map((domain, idx) => (
                              <motion.div
                                key={domain.title}
                                className="page1-domain"
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.06 * idx, duration: 0.28 }}
                              >
                                <div className="page1-domain__title">{domain.title}</div>
                                <p className="page1-domain__desc">{domain.detail}</p>
                              </motion.div>
                            ))}
                          </div>

                          <p className="page1-summary">{currentPage.capabilitiesSummary}</p>
                        </div>

                        <figure className="newspaper__photo-wrap">
                          <div className="newspaper__photo-frame">
                            <img
                              src={dossierImg}
                              alt="Kamal Sharma halftone portrait"
                              className="newspaper__photo-img"
                              loading="lazy"
                            />
                            <div className="newspaper__photo-dots" aria-hidden="true" />
                            <div className="newspaper__photo-crimson" aria-hidden="true" />
                          </div>
                          <figcaption className="newspaper__photo-caption">
                            <span>FIG 01. KAMAL SHARMA</span>
                            <span>EDITION KS-003</span>
                          </figcaption>
                        </figure>
                      </div>
                    ) : (
                      <div className="news-columns">
                        {currentPage.sections.map((sec) => (
                          <article key={sec.code} className="news-section">
                            <div className="news-section__code">{sec.code}</div>
                            <h4 className="news-section__title">{sec.title}</h4>
                            <p className="news-section__summary">{sec.summary}</p>
                            <ul className="news-section__list">
                              {sec.items.map((tech, tIdx) => (
                                <motion.li
                                  key={tech}
                                  className="news-section__tech"
                                  initial={{ opacity: 0, y: 6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    delay: Math.min(0.32, tIdx * 0.025),
                                    duration: 0.22,
                                  }}
                                >
                                  {tech}
                                </motion.li>
                              ))}
                            </ul>
                          </article>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* NAVIGATION CONTROLS BENEATH NEWSPAPER */}
          <div className="newspaper-controls">
            <button
              type="button"
              className="newspaper-controls__btn"
              onClick={() => goToPage(pageIndex - 1)}
              aria-label="Previous newspaper page"
            >
              <ChevronLeft size={15} />
              <span>PREVIOUS</span>
            </button>

            <div className="newspaper-controls__pages" role="tablist" aria-label="Newspaper pages">
              {NEWSPAPER_PAGES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={pageIndex === idx}
                  className={`newspaper-controls__dot ${
                    pageIndex === idx ? 'newspaper-controls__dot--active' : ''
                  }`}
                  onClick={() => goToPage(idx)}
                >
                  {p.pageNum}/0{totalPages}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="newspaper-controls__btn"
              onClick={() => goToPage(pageIndex + 1)}
              aria-label="Next newspaper page"
            >
              <span>NEXT</span>
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="newspaper-controls__hint">
            AUTO-ADVANCING EVERY 5.5S (HOVER TO PAUSE) // ARROWS OR SWIPE TO BROWSE
          </div>
        </div>
      </div>
    </section>
  );
}
