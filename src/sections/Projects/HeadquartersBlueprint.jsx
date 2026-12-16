import { BUILDING_FLOORS } from '../../data/projects';
import './HeadquartersBlueprint.css';

const DECORATIVE_COLUMNS = [374, 434, 494, 606, 666, 726];

export default function HeadquartersBlueprint({
  projects,
  activeProject,
  onHoverProject,
  onLeaveProject,
  onSelectProject,
}) {
  const activeId = activeProject?.id || null;
  const activeFloorId = activeProject?.floorId || null;

  // Compute dynamic connection path from active hotspot anchor to right dossier edge
  const connectionPath = activeProject
    ? `M ${activeProject.anchor.x} ${activeProject.anchor.y} L ${Math.min(
        1060,
        activeProject.anchor.x + 90
      )} ${activeProject.anchor.y} L 1118 ${activeProject.anchor.y}`
    : null;

  return (
    <div className="hq-blueprint">
      <div className="hq-blueprint__scan" aria-hidden="true" />

      <svg
        className="hq-blueprint__svg"
        viewBox="0 0 1120 760"
        role="img"
        aria-label="Interactive Royal Mint Operation Headquarters Blueprint"
      >
        <defs>
          <pattern id="bpGridSmall" width="28" height="28" patternUnits="userSpaceOnUse">
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="rgba(244,240,237,0.04)"
              strokeWidth="0.7"
            />
          </pattern>
          <pattern id="bpGridMajor" width="112" height="112" patternUnits="userSpaceOnUse">
            <rect width="112" height="112" fill="url(#bpGridSmall)" />
            <path
              d="M 112 0 L 0 0 0 112"
              fill="none"
              stroke="rgba(244,240,237,0.085)"
              strokeWidth="0.9"
            />
          </pattern>
          <pattern id="vaultHatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(227,27,45,0.16)" strokeWidth="1.2" />
          </pattern>
          <radialGradient id="windowRedGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#E31B2D" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#B51220" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#350609" stopOpacity="0.06" />
          </radialGradient>
        </defs>

        {/* Blueprint Grid Background */}
        <rect width="1120" height="760" fill="url(#bpGridMajor)" />

        {/* Technical Blueprint Coordinate Axes & Annotations */}
        <g stroke="rgba(244,240,237,0.16)" strokeWidth="0.8" strokeDasharray="4 4">
          <line x1="560" y1="20" x2="560" y2="740" />
          <line x1="80" y1="560" x2="1040" y2="560" />
        </g>
        <g fill="rgba(138,129,129,0.75)" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.5">
          <text x="28" y="34">SEC // ROYAL-MINT-HQ-ELEVATION</text>
          <text x="900" y="34">SCALE 1:120 // REV 06</text>
          <text x="568" y="36">AXIS SYMMETRY</text>
          <text x="28" y="218">ELEV +14.2M</text>
          <text x="28" y="348">ELEV +08.6M</text>
          <text x="28" y="490">ELEV +00.0M</text>
          <text x="28" y="646">SUB -04.5M</text>
        </g>

        {/* Floor Elevation Highlight Bands */}
        <g>
          {BUILDING_FLOORS.map((floor) => (
            <rect
              key={floor.id}
              x="128"
              y={floor.y}
              width="864"
              height={floor.h}
              fill="rgba(244,240,237,0.015)"
              className={`hq-floor-band ${
                activeFloorId === floor.id ? 'hq-floor-band--active' : ''
              }`}
            />
          ))}
        </g>

        {/* ARCHITECTURAL FACADE — ROOFTOP & CLASSICAL PEDIMENT */}
        <g stroke="rgba(244,240,237,0.38)" strokeWidth="1.2" fill="rgba(16,8,9,0.85)">
          {/* Spire / Flagpole */}
          <line x1="560" y1="26" x2="560" y2="62" stroke="#E31B2D" strokeWidth="1.6" />
          <circle cx="560" cy="26" r="3" fill="#E31B2D" stroke="none" />

          {/* Main Triangular Pediment */}
          <polygon points="324,140 560,62 796,140" fill="rgba(22,10,12,0.92)" />
          <polygon points="366,132 560,76 754,132" fill="rgba(53,6,9,0.35)" stroke="rgba(244,240,237,0.22)" />
          <text
            x="560"
            y="122"
            textAnchor="middle"
            fill="rgba(232,221,198,0.65)"
            stroke="none"
            fontFamily="Anton, sans-serif"
            fontSize="16"
            letterSpacing="4"
          >
            OPERATION HEADQUARTERS
          </text>

          {/* Roof Balustrades (Left & Right Wings) */}
          <rect x="132" y="138" width="192" height="24" />
          <rect x="796" y="138" width="192" height="24" />
          <rect x="120" y="156" width="880" height="8" fill="rgba(244,240,237,0.12)" />
        </g>

        {/* MAIN INSTITUTIONAL BUILDING SHELL */}
        <g stroke="rgba(244,240,237,0.36)" strokeWidth="1.2" fill="none">
          {/* Outer Walls */}
          <rect x="132" y="164" width="856" height="396" fill="rgba(12,7,8,0.72)" />
          {/* Floor Dividers / Entablatures */}
          <line x1="126" y1="276" x2="994" y2="276" strokeWidth="2.2" />
          <line x1="126" y1="414" x2="994" y2="414" strokeWidth="2.4" />
          {/* Grand Plinth / Steps */}
          <rect x="108" y="560" width="904" height="10" fill="rgba(244,240,237,0.08)" />
          <rect x="96" y="570" width="928" height="10" fill="rgba(244,240,237,0.06)" />
          <rect x="84" y="580" width="952" height="10" fill="rgba(244,240,237,0.04)" />
        </g>

        {/* DECORATIVE INACTIVE ARCHITECTURAL WINDOWS (DIMMED CONTEXT) */}
        <g stroke="rgba(244,240,237,0.18)" strokeWidth="1" fill="rgba(53,6,9,0.22)">
          {/* Second Floor Flanking Windows */}
          {[168, 398, 668, 898].map((wx) => (
            <g key={`s-${wx}`}>
              <rect x={wx} y="186" width="54" height="72" rx="2" />
              <line x1={wx + 27} y1="186" x2={wx + 27} y2="258" />
              <line x1={wx} y1="222" x2={wx + 54} y2="222" />
            </g>
          ))}
          {/* First Floor Flanking & Center Windows */}
          {[166, 444, 533, 622, 900].map((wx) => (
            <g key={`f-${wx}`}>
              <rect x={wx} y="308" width="54" height="82" />
              <polygon points={`${wx - 4},308 ${wx + 27},294 ${wx + 58},308`} fill="rgba(244,240,237,0.08)" />
              <line x1={wx + 27} y1="308" x2={wx + 27} y2="390" />
            </g>
          ))}
        </g>

        {/* GRAND CENTRAL PORTICO COLUMNS & ARCHED ENTRANCE (GROUND FLOOR) */}
        <g stroke="rgba(244,240,237,0.34)" strokeWidth="1.1">
          {DECORATIVE_COLUMNS.map((cx) => (
            <g key={`col-${cx}`}>
              <rect x={cx} y="424" width="20" height="136" fill="rgba(20,10,12,0.9)" />
              <line x1={cx + 6} y1="430" x2={cx + 6} y2="554" stroke="rgba(244,240,237,0.14)" />
              <line x1={cx + 14} y1="430" x2={cx + 14} y2="554" stroke="rgba(244,240,237,0.14)" />
            </g>
          ))}
          {/* Central Vaulted Entrance Doors */}
          <path
            d="M 526 560 L 526 474 A 34 34 0 0 1 594 474 L 594 560 Z"
            fill="rgba(53,6,9,0.45)"
            stroke="rgba(227,27,45,0.45)"
          />
          <line x1="560" y1="440" x2="560" y2="560" stroke="rgba(244,240,237,0.22)" />
        </g>

        {/* SUBTERRANEAN BASEMENT CUTAWAY VAULT */}
        <g>
          <rect
            x="132"
            y="590"
            width="856"
            height="108"
            fill="url(#vaultHatch)"
            stroke="rgba(244,240,237,0.3)"
            strokeWidth="1.2"
          />
          <rect
            x="148"
            y="602"
            width="260"
            height="82"
            fill="rgba(12,7,8,0.85)"
            stroke="rgba(244,240,237,0.16)"
          />
          <rect
            x="712"
            y="602"
            width="260"
            height="82"
            fill="rgba(12,7,8,0.85)"
            stroke="rgba(244,240,237,0.16)"
          />
          <text x="278" y="647" textAnchor="middle" fill="rgba(138,129,129,0.65)" fontFamily="JetBrains Mono, monospace" fontSize="9">
            STRUCTURAL VAULT // WEST
          </text>
          <text x="842" y="647" textAnchor="middle" fill="rgba(138,129,129,0.65)" fontFamily="JetBrains Mono, monospace" fontSize="9">
            STRUCTURAL VAULT // EAST
          </text>
        </g>

        {/* DATA-DRIVEN INTERACTIVE PROJECT HOTSPOTS */}
        <g>
          {projects.map((project) => {
            const { x, y, w, h } = project.hotspot;
            const isActive = activeId === project.id;
            const isDimmed = Boolean(activeId && !isActive);

            return (
              <g
                key={project.id}
                id={`hotspot-${project.id}`}
                className={`hq-hotspot ${isActive ? 'hq-hotspot--active' : ''} ${
                  isDimmed ? 'hq-hotspot--dimmed' : ''
                }`}
                role="button"
                tabIndex={0}
                aria-label={`${project.code} ${project.title} — ${project.subtitle}`}
                onMouseEnter={() => onHoverProject(project)}
                onMouseLeave={onLeaveProject}
                onFocus={() => onHoverProject(project)}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
              >
                {/* Illuminated Red Glow Fill */}
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill="url(#windowRedGlow)"
                  className="hq-hotspot__glow"
                />

                {/* Window Mullions */}
                <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="rgba(244,240,237,0.16)" strokeWidth="1" />
                <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="rgba(244,240,237,0.16)" strokeWidth="1" />

                {/* Interactive Frame */}
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill="transparent"
                  className="hq-hotspot__frame"
                />

                {/* Corner Tactical Brackets */}
                {isActive && (
                  <g stroke="#E31B2D" strokeWidth="2.5" fill="none">
                    <path d={`M ${x - 4} ${y + 10} L ${x - 4} ${y - 4} L ${x + 10} ${y - 4}`} />
                    <path d={`M ${x + w - 10} ${y - 4} L ${x + w + 4} ${y - 4} L ${x + w + 4} ${y + 10}`} />
                    <path d={`M ${x - 4} ${y + h - 10} L ${x - 4} ${y + h + 4} L ${x + 10} ${y + h + 4}`} />
                    <path d={`M ${x + w - 10} ${y + h + 4} L ${x + w + 4} ${y + h + 4} L ${x + w + 4} ${y + h - 10}`} />
                  </g>
                )}

                {/* Operational Room Label */}
                <text x={x + 8} y={y + 16} className="hq-hotspot__tag">
                  {project.code}
                </text>
                <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" className="hq-hotspot__title">
                  {project.title.length > 16 ? project.title.slice(0, 15) + '…' : project.title}
                </text>
              </g>
            );
          })}
        </g>

        {/* Animated Red Connection Line from Active Window to Dossier Panel */}
        {connectionPath && (
          <g aria-hidden="true">
            <circle
              cx={activeProject.anchor.x}
              cy={activeProject.anchor.y}
              r="5"
              fill="#E31B2D"
            />
            <path d={connectionPath} className="hq-connection-line" />
          </g>
        )}
      </svg>

      {/* Building Legend */}
      <div className="hq-blueprint__legend">
        {BUILDING_FLOORS.map((floor) => (
          <div
            key={floor.id}
            className={`hq-legend-item ${
              activeFloorId === floor.id ? 'hq-legend-item--active' : ''
            }`}
          >
            <span className="hq-legend-item__code">{floor.code}</span>
            <span className="hq-legend-item__label">{floor.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
