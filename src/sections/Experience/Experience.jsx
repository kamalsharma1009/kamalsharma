import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, FileText, MapPin, X } from 'lucide-react';
import { EXPERIENCE } from '../../data/experience';
import './Experience.css';

export default function Experience() {
  const [selectedExp, setSelectedExp] = useState(null);

  useEffect(() => {
    if (!selectedExp) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedExp(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedExp]);

  return (
    <section id="experience" className="experience-dossier">
      <div className="container">
        <div className="experience-dossier__header" data-reveal>
          <div>
            <div className="experience-dossier__eyebrow">04 // PERSONNEL ARCHIVE</div>
            <h2 className="experience-dossier__heading">
              THE PEOPLE <span className="experience-dossier__heading-accent">BEHIND THE MISSION.</span>
            </h2>
          </div>

          <div className="experience-dossier__right">
            <div className="experience-dossier__concept">
              THE MISSION DOSSIER // PROFESSIONAL ASSIGNMENTS &amp; PERSONNEL RECORDS
            </div>
            <p className="experience-dossier__sub">
              Every operation leaves a record. Every experience shapes the strategist.
            </p>
          </div>
        </div>

        <div className="dossier-grid" data-reveal>
          {EXPERIENCE.map((exp) => (
            <button
              key={exp.id}
              type="button"
              className="mission-card"
              onClick={() => setSelectedExp(exp)}
              aria-label={`Inspect ${exp.company} personnel dossier`}
            >
              <span className="mission-card__scan" aria-hidden="true" />
              <span className="mission-card__stamp" aria-hidden="true">
                CLASSIFIED
              </span>

              <div>
                <div className="mission-card__top">
                  <span className="mission-card__id">
                    <span className="mission-card__dot" aria-hidden="true" />
                    <span>{exp.fileCode}</span>
                  </span>
                  <span className="mission-card__period">{exp.period}</span>
                </div>

                <div className="mission-card__head" style={{ marginTop: '0.55rem' }}>
                  <h3 className="mission-card__company">
                    {exp.number} — {exp.company}
                  </h3>
                  <div className="mission-card__role">{exp.role}</div>
                </div>

                <ul className="mission-card__list" style={{ marginTop: '0.6rem' }}>
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="mission-card__footer">
                <div className="mission-card__tags">
                  {exp.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="mission-card__tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="mission-card__loc">{exp.location}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* PERSONNEL FILE DETAIL MODAL */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            className="personnel-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedExp(null)}
          >
            <motion.div
              className="personnel-modal"
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedExp.company} personnel dossier`}
            >
              <button
                type="button"
                className="personnel-modal__close"
                onClick={() => setSelectedExp(null)}
                aria-label="Close personnel file"
              >
                <X size={18} />
              </button>

              <div className="mission-card__top" style={{ paddingRight: '3rem' }}>
                <span className="mission-card__id">{selectedExp.fileCode}</span>
                <span className="mission-card__period">{selectedExp.period}</span>
              </div>

              <h3 className="mission-card__company" style={{ fontSize: 'clamp(1.85rem, 4vw, 2.65rem)', marginTop: '0.5rem' }}>
                {selectedExp.company}
              </h3>
              <div className="mission-card__role" style={{ fontSize: '1.05rem', marginTop: '0.25rem' }}>
                {selectedExp.role}
              </div>
              <div
                className="mission-card__loc"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.35rem' }}
              >
                <MapPin size={12} color="#E31B2D" />
                <span>{selectedExp.location}</span>
              </div>

              <div className="personnel-modal__section">
                <div className="personnel-modal__label">
                  <FileText size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />
                  RESPONSIBILITIES
                </div>
                <ul className="mission-card__list">
                  {selectedExp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {selectedExp.achievements?.length > 0 && (
                <div className="personnel-modal__section">
                  <div className="personnel-modal__label">
                    <Award size={13} style={{ display: 'inline', marginRight: '0.4rem' }} />
                    ACHIEVEMENTS
                  </div>
                  <ul className="mission-card__list">
                    {selectedExp.achievements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="personnel-modal__section">
                <div className="personnel-modal__label">TECHNOLOGIES USED</div>
                <div className="mission-card__tags">
                  {selectedExp.technologies.map((tech) => (
                    <span key={tech} className="mission-card__tag" style={{ fontSize: '0.7rem', padding: '0.24rem 0.55rem', color: 'var(--ivory)' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
