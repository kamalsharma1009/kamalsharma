import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Crosshair, Eye, Github } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import HeadquartersBlueprint from './HeadquartersBlueprint';
import OperationCaseStudyModal from './OperationCaseStudyModal';
import './Projects.css';

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [pinnedProject, setPinnedProject] = useState(null);
  const [modalProject, setModalProject] = useState(null);
  const leaveTimerRef = useRef(null);

  const activeProject = hoveredProject || pinnedProject;

  const cancelLeave = () => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
  };

  const handleHoverProject = (project) => {
    cancelLeave();
    setHoveredProject(project);
  };

  const handleLeaveProject = () => {
    cancelLeave();
    leaveTimerRef.current = setTimeout(() => {
      setHoveredProject(null);
    }, 180);
  };

  const handleSelectProject = (project) => {
    setPinnedProject(project);
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse) {
      // On mobile: first tap reveals preview; if already pinned, open modal
      if (pinnedProject?.id === project.id) {
        setModalProject(project);
      }
      return;
    }
    setModalProject(project);
  };

  const handleJumpProject = (project) => {
    setPinnedProject(project);
    setHoveredProject(project);
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects__header" data-reveal>
          <div>
            <div className="projects__eyebrow">02 / OPERATION HEADQUARTERS</div>
            <h2 className="projects__heading">
              EVERY OPERATION
              <span className="projects__heading-accent">STARTS WITH A PLAN.</span>
            </h2>
          </div>

          <div className="projects__intro-right">
            <p className="projects__subtitle">
              Behind every successful operation lies a carefully engineered system. Explore the
              projects, technologies and solutions I&apos;ve built.
            </p>
            <div className="projects__status">
              <span className="projects__status-dot" aria-hidden="true" />
              <span>OPERATION ARCHIVE: ACTIVE</span>
            </div>
          </div>
        </div>

        <div className="hq-workspace" data-reveal>
          <HeadquartersBlueprint
            projects={PROJECTS}
            activeProject={activeProject}
            onHoverProject={handleHoverProject}
            onLeaveProject={handleLeaveProject}
            onSelectProject={handleSelectProject}
          />

          <aside className="hq-sidebar" aria-label="Operation Dossier & Control">
            {/* Compact Dossier Preview Panel (State 3) */}
            <div
              onMouseEnter={cancelLeave}
              onMouseLeave={handleLeaveProject}
            >
              <AnimatePresence mode="wait">
                {activeProject ? (
                  <motion.div
                    key={activeProject.id}
                    className="hq-dossier"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div>
                      <div className="hq-dossier__top">
                        <span>{activeProject.code}</span>
                        <span className="hq-dossier__room">{activeProject.roomCode}</span>
                      </div>
                      <h3 className="hq-dossier__title">{activeProject.title}</h3>
                      <div className="hq-dossier__cat">{activeProject.category}</div>
                    </div>

                    <p className="hq-dossier__desc">{activeProject.shortDescription}</p>

                    <div className="hq-dossier__stack">
                      {activeProject.stack.slice(0, 5).map((tech) => (
                        <span key={tech} className="hq-dossier__tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="hq-dossier__cta"
                      onClick={() => setModalProject(activeProject)}
                    >
                      <span>View Case Study</span>
                      <Eye size={15} />
                    </button>

                    {(activeProject.githubUrl || activeProject.liveUrl) && (
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {activeProject.githubUrl && (
                          <a
                            href={activeProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hq-dossier__cta"
                            style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderColor: 'var(--border-strong)' }}
                          >
                            <span>GitHub</span>
                            <Github size={14} />
                          </a>
                        )}
                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hq-dossier__cta"
                            style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderColor: 'var(--border-strong)' }}
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    className="hq-dossier hq-dossier--empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Crosshair size={22} color="#E31B2D" />
                    <div className="hq-dossier__top">
                      <span>TARGETING STANDBY</span>
                    </div>
                    <p className="hq-dossier__desc">
                      Hover or tap any illuminated room on the Royal Mint blueprint to inspect its
                      classified operation dossier, or click to open the full case study.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Professor's Planning Interface */}
            <div className="hq-control">
              <div className="hq-control__title">OPERATION CONTROL</div>
              <div className="hq-control__stats">
                <div className="hq-control__row">
                  <span className="hq-control__key">TOTAL OPERATIONS</span>
                  <span className="hq-control__val">
                    {String(PROJECTS.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="hq-control__row">
                  <span className="hq-control__key">ACTIVE PROJECT</span>
                  <span className="hq-control__val">
                    {activeProject ? activeProject.title : 'NONE SELECTED'}
                  </span>
                </div>
                <div className="hq-control__row">
                  <span className="hq-control__key">SELECTED FLOOR</span>
                  <span className="hq-control__val">
                    {activeProject ? activeProject.floorLabel : 'ALL LEVELS'}
                  </span>
                </div>
              </div>

              <div className="hq-control__index" role="group" aria-label="Quick jump to operation">
                {PROJECTS.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    className={`hq-control__jump ${
                      activeProject?.id === project.id ? 'hq-control__jump--active' : ''
                    }`}
                    onClick={() => handleJumpProject(project)}
                    onDoubleClick={() => setModalProject(project)}
                  >
                    {project.code}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <AnimatePresence>
        {modalProject && (
          <OperationCaseStudyModal
            project={modalProject}
            onClose={() => setModalProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
