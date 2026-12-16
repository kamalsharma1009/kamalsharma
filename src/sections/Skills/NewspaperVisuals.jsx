/* Vintage ink line-art & infographic SVGs for The Technical Times */

export function BackendSchematicSvg() {
  return (
    <svg viewBox="0 0 260 76" className="news-illus" aria-hidden="true">
      <rect x="8" y="18" width="60" height="40" fill="none" stroke="#1C1917" strokeWidth="1.2" />
      <text x="38" y="42" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono" fill="#1C1917">CLIENT</text>
      <line x1="68" y1="38" x2="100" y2="38" stroke="#9E111B" strokeWidth="1.4" strokeDasharray="3 2" />
      <polygon points="130,12 162,38 130,64 98,38" fill="rgba(158,17,27,0.1)" stroke="#9E111B" strokeWidth="1.2" />
      <text x="130" y="41" textAnchor="middle" fontSize="7.5" fontFamily="IBM Plex Mono" fill="#1C1917">API/JWT</text>
      <line x1="162" y1="38" x2="192" y2="38" stroke="#9E111B" strokeWidth="1.4" strokeDasharray="3 2" />
      <rect x="192" y="18" width="60" height="40" fill="none" stroke="#1C1917" strokeWidth="1.2" />
      <text x="222" y="42" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono" fill="#1C1917">ORM/DB</text>
    </svg>
  );
}

export function AiHalftoneSvg() {
  return (
    <svg viewBox="0 0 260 88" className="news-illus" aria-hidden="true">
      <defs>
        <pattern id="aiDots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="rgba(28,25,23,0.28)" />
        </pattern>
      </defs>
      <rect x="6" y="6" width="248" height="76" fill="url(#aiDots)" stroke="#1C1917" strokeWidth="1" />
      {/* Neural nodes */}
      {[28, 60].map((y) => (
        <circle key={`l-${y}`} cx="44" cy={y} r="6" fill="#ECE2CE" stroke="#1C1917" strokeWidth="1.3" />
      ))}
      {[22, 44, 66].map((y) => (
        <circle key={`m-${y}`} cx="130" cy={y} r="6" fill="#ECE2CE" stroke="#9E111B" strokeWidth="1.5" />
      ))}
      <circle cx="216" cy="44" r="9" fill="#9E111B" />
      {/* Connections */}
      {[28, 60].map((y1) =>
        [22, 44, 66].map((y2) => (
          <line key={`${y1}-${y2}`} x1="50" y1={y1} x2="124" y2={y2} stroke="#1C1917" strokeWidth="0.8" opacity="0.55" />
        ))
      )}
      {[22, 44, 66].map((y1) => (
        <line key={`o-${y1}`} x1="136" y1={y1} x2="207" y2="44" stroke="#9E111B" strokeWidth="1.1" />
      ))}
      <text x="216" y="68" textAnchor="middle" fontSize="7.5" fontFamily="IBM Plex Mono" fill="#1C1917">INFERENCE</text>
    </svg>
  );
}

export function DataInfographicSvg() {
  return (
    <div className="news-infographic" aria-hidden="true">
      <div className="news-infographic__head">
        <span>FIG 04 // ANALYTICS DISPATCH</span>
        <span className="news-infographic__tag">KPI TELEMETRY</span>
      </div>
      <svg viewBox="0 0 260 110" className="news-illus" style={{ border: 'none', margin: 0 }}>
        {/* Bar chart */}
        {[
          { x: 18, h: 42, red: false },
          { x: 36, h: 58, red: false },
          { x: 54, h: 72, red: true },
          { x: 72, h: 50, red: false },
          { x: 90, h: 82, red: true },
        ].map((b) => (
          <rect
            key={b.x}
            x={b.x}
            y={94 - b.h}
            width="12"
            height={b.h}
            fill={b.red ? '#9E111B' : '#1C1917'}
          />
        ))}
        <line x1="12" y1="94" x2="112" y2="94" stroke="#1C1917" strokeWidth="1" />

        {/* Trend sparkline */}
        <polyline
          points="134,82 158,64 182,70 206,36 230,44 248,20"
          fill="none"
          stroke="#9E111B"
          strokeWidth="1.8"
        />
        {[
          [134, 82],
          [158, 64],
          [182, 70],
          [206, 36],
          [230, 44],
          [248, 20],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.8" fill="#1C1917" />
        ))}
        <line x1="130" y1="94" x2="250" y2="94" stroke="#1C1917" strokeWidth="1" />
        <text x="132" y="106" fontSize="7.5" fontFamily="IBM Plex Mono" fill="#4A433B">EDA // DAX // POWER QUERY</text>
      </svg>
    </div>
  );
}

export function DatabaseVaultSvg() {
  return (
    <svg viewBox="0 0 260 66" className="news-illus" aria-hidden="true">
      {[46, 130, 214].map((cx, i) => (
        <g key={cx}>
          <ellipse cx={cx} cy="18" rx="26" ry="7" fill="none" stroke={i === 1 ? '#9E111B' : '#1C1917'} strokeWidth="1.2" />
          <path d={`M ${cx - 26} 18 L ${cx - 26} 46 A 26 7 0 0 0 ${cx + 26} 46 L ${cx + 26} 18`} fill="none" stroke={i === 1 ? '#9E111B' : '#1C1917'} strokeWidth="1.2" />
          <path d={`M ${cx - 26} 32 A 26 7 0 0 0 ${cx + 26} 32`} fill="none" stroke={i === 1 ? '#9E111B' : '#1C1917'} strokeWidth="0.9" opacity="0.7" />
        </g>
      ))}
      <line x1="72" y1="32" x2="104" y2="32" stroke="#1C1917" strokeDasharray="3 2" />
      <line x1="156" y1="32" x2="188" y2="32" stroke="#1C1917" strokeDasharray="3 2" />
    </svg>
  );
}

export function CloudPipelineSvg() {
  return (
    <svg viewBox="0 0 260 68" className="news-illus" aria-hidden="true">
      <rect x="10" y="18" width="52" height="32" fill="none" stroke="#1C1917" strokeWidth="1.1" />
      <text x="36" y="37" textAnchor="middle" fontSize="7.5" fontFamily="IBM Plex Mono" fill="#1C1917">GIT</text>
      <line x1="62" y1="34" x2="96" y2="34" stroke="#9E111B" strokeWidth="1.3" />
      <rect x="96" y="18" width="66" height="32" fill="rgba(158,17,27,0.1)" stroke="#9E111B" strokeWidth="1.2" />
      <text x="129" y="37" textAnchor="middle" fontSize="7.5" fontFamily="IBM Plex Mono" fill="#1C1917">CI / CD</text>
      <line x1="162" y1="34" x2="196" y2="34" stroke="#9E111B" strokeWidth="1.3" />
      <rect x="196" y="18" width="54" height="32" fill="none" stroke="#1C1917" strokeWidth="1.1" />
      <text x="223" y="37" textAnchor="middle" fontSize="7.5" fontFamily="IBM Plex Mono" fill="#1C1917">CLOUD</text>
    </svg>
  );
}
