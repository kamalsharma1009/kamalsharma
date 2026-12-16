import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Coffee,
  Cpu,
  FileText,
  Github,
  Layers,
  MapPin,
  Mic,
  Receipt,
  SearchCheck,
  ShieldCheck,
  Utensils,
  X,
} from 'lucide-react';
import OperationDiagram from './OperationDiagram';
import './OperationCaseStudyModal.css';

const PROJECT_ICONS = {
  'op-01': MapPin,
  'op-02': Coffee,
  'op-03': CalendarClock,
  'op-04': Activity,
  'op-05': Utensils,
  'op-06': Receipt,
  'op-07': SearchCheck,
  'op-08': Mic,
};

export default function OperationCaseStudyModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    closeBtnRef.current?.focus();

    // Lock background page scroll (including Lenis) while modal is open
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const ProjectIcon = PROJECT_ICONS[project.id] || FileText;

  return (
    <motion.div
      className="case-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="case-modal"
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-modal-title"
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="case-modal__close"
          onClick={onClose}
          aria-label="Close classified dossier"
        >
          <X size={18} />
        </button>

        <div className="case-modal__header-row">
          <div className="case-modal__icon-box" aria-hidden="true">
            <ProjectIcon size={24} />
          </div>

          <div>
            <div className="case-modal__meta">
              <span>OPERATION NUMBER: {project.code}</span>
              <span>// {project.category}</span>
              <span>// {project.floorLabel}</span>
              {project.badge && <span className="case-modal__badge">{project.badge}</span>}
            </div>

            <h3 id="case-modal-title" className="case-modal__title">
              {project.title}
            </h3>
            <div className="case-modal__subtitle">{project.subtitle}</div>
          </div>
        </div>

        <div className="case-modal__divider" />

        <OperationDiagram projectId={project.id} />

        <div className="case-modal__grid">
          <div className="case-modal__block case-modal__block--full">
            <span className="case-modal__label">
              <FileText size={14} />
              <span>PROJECT OVERVIEW</span>
            </span>
            <p className="case-modal__text">{project.overview}</p>
          </div>

          <div className="case-modal__block">
            <span className="case-modal__label">
              <AlertTriangle size={14} />
              <span>PROBLEM STATEMENT</span>
            </span>
            <p className="case-modal__text">{project.problem}</p>
          </div>

          <div className="case-modal__block">
            <span className="case-modal__label">
              <ShieldCheck size={14} />
              <span>SOLUTION</span>
            </span>
            <p className="case-modal__text">{project.solution}</p>
          </div>

          <div className="case-modal__block case-modal__block--full">
            <span className="case-modal__label">
              <CheckCircle2 size={14} />
              <span>KEY FEATURES</span>
            </span>
            <ul className="case-modal__features">
              {project.features.map((feat) => (
                <li key={feat}>
                  <CheckCircle2 size={14} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="case-modal__block case-modal__block--full">
            <span className="case-modal__label">
              <Cpu size={14} />
              <span>SYSTEM ARCHITECTURE</span>
            </span>
            <div className="case-modal__arch">{project.architecture}</div>
          </div>

          <div className="case-modal__block case-modal__block--full">
            <span className="case-modal__label">
              <Layers size={14} />
              <span>TECHNOLOGY STACK</span>
            </span>
            <div className="case-modal__stack">
              {project.stack.map((tech) => (
                <span key={tech} className="case-modal__tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="case-modal__links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-modal__link"
              >
                <Github size={15} />
                <span>GITHUB REPOSITORY</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-modal__link"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
