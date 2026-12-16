/* Project-specific operational SVG blueprints for Case Study Modal */
export default function OperationDiagram({ projectId }) {
  return (
    <div className="case-modal__diagram" aria-hidden="true">
      <div className="case-modal__diagram-label">OPERATIONAL SCHEMATIC // {projectId.toUpperCase()}</div>
      <svg viewBox="0 0 640 150" className="case-modal__diagram-svg">
        <defs>
          <pattern id="modalGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(244,240,237,0.05)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="640" height="150" fill="url(#modalGrid)" />

        {projectId === 'op-01' && (
          <g stroke="rgba(244,240,237,0.45)" fill="none" strokeWidth="1.2">
            {/* Geofence Radar */}
            <circle cx="110" cy="75" r="52" strokeDasharray="4 4" stroke="rgba(227,27,45,0.5)" />
            <circle cx="110" cy="75" r="32" stroke="rgba(227,27,45,0.75)" />
            <circle cx="110" cy="75" r="6" fill="#E31B2D" stroke="none" />
            <text x="110" y="138" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="9" fontFamily="JetBrains Mono">GPS GEOFENCE</text>

            <path d="M 170 75 L 255 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="260" y="42" width="120" height="66" rx="4" fill="rgba(53,6,9,0.35)" />
            <text x="320" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">SELFIE + QUEUE</text>
            <text x="320" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">OFFLINE SYNC</text>

            <path d="M 385 75 L 465 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="470" y="42" width="130" height="66" rx="4" fill="rgba(181,18,32,0.18)" stroke="#E31B2D" />
            <text x="535" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">FIRESTORE</text>
            <text x="535" y="88" textAnchor="middle" fill="#E8DDC6" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">ADMIN DASHBOARD</text>
          </g>
        )}

        {projectId === 'op-02' && (
          <g stroke="rgba(244,240,237,0.45)" fill="none" strokeWidth="1.2">
            <rect x="45" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="112" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">POS TERMINAL</text>
            <text x="112" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">BILLING &amp; ORDERS</text>

            <path d="M 185 75 L 250 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="255" y="42" width="135" height="66" rx="3" fill="rgba(181,18,32,0.18)" stroke="#E31B2D" />
            <text x="322" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">EXPRESS + PRISMA</text>
            <text x="322" y="88" textAnchor="middle" fill="#E8DDC6" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">INVENTORY ENGINE</text>

            <path d="M 395 75 L 460 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="465" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="532" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">POSTGRESQL</text>
            <text x="532" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">SALES ANALYTICS</text>
          </g>
        )}

        {projectId === 'op-03' && (
          <g stroke="rgba(244,240,237,0.4)" fill="none" strokeWidth="1.1">
            {/* Timetable Matrix */}
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => {
                const active = (row + col) % 3 === 0;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={55 + col * 38}
                    y={30 + row * 22}
                    width="32"
                    height="16"
                    fill={active ? 'rgba(227,27,45,0.32)' : 'rgba(255,255,255,0.03)'}
                    stroke={active ? '#E31B2D' : 'rgba(244,240,237,0.18)'}
                  />
                );
              })
            )}
            <text x="150" y="136" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="9" fontFamily="JetBrains Mono">CONFLICT-FREE MATRIX</text>

            <path d="M 260 75 L 335 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <circle cx="385" cy="75" r="34" fill="rgba(181,18,32,0.18)" stroke="#E31B2D" />
            <text x="385" y="72" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="9.5" fontFamily="Space Grotesk">GENETIC</text>
            <text x="385" y="86" textAnchor="middle" fill="#E8DDC6" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">SOLVER</text>

            <path d="M 424 75 L 475 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="480" y="45" width="120" height="60" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="540" y="72" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">OPTIMIZED</text>
            <text x="540" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">SCHEDULE DB</text>
          </g>
        )}

        {projectId === 'op-04' && (
          <g stroke="rgba(244,240,237,0.45)" fill="none" strokeWidth="1.2">
            <rect x="45" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <polyline points="62,82 82,82 94,56 108,94 122,68 134,82 162,82" stroke="#E31B2D" strokeWidth="1.8" />
            <text x="112" y="128" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">CLINICAL FEATURES</text>

            <path d="M 185 75 L 250 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="255" y="42" width="135" height="66" rx="3" fill="rgba(181,18,32,0.18)" stroke="#E31B2D" />
            <text x="322" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">ML PIPELINE</text>
            <text x="322" y="88" textAnchor="middle" fill="#E8DDC6" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">PREPROCESSING</text>

            <path d="M 395 75 L 460 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="465" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="532" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">DJANGO WEB</text>
            <text x="532" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">PREDICTION VIEW</text>
          </g>
        )}

        {projectId === 'op-05' && (
          <g stroke="rgba(244,240,237,0.45)" fill="none" strokeWidth="1.2">
            <rect x="45" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="112" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">REACT NATIVE</text>
            <text x="112" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">USER PREFERENCES</text>

            <path d="M 185 75 L 250 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <polygon points="322,36 378,75 322,114 266,75" fill="rgba(181,18,32,0.22)" stroke="#E31B2D" />
            <text x="322" y="72" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">GEMINI AI</text>
            <text x="322" y="87" textAnchor="middle" fill="#E8DDC6" stroke="none" fontSize="8" fontFamily="JetBrains Mono">ENGINE</text>

            <path d="M 382 75 L 460 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="465" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="532" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">CURATED FEED</text>
            <text x="532" y="88" textAnchor="middle" fill="#E31B2D" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">PATENT ACCEPTED</text>
          </g>
        )}

        {projectId === 'op-06' && (
          <g stroke="rgba(244,240,237,0.45)" fill="none" strokeWidth="1.2">
            <rect x="45" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="112" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">LEDGER &amp; DUES</text>
            <text x="112" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">VALIDATION</text>

            <path d="M 185 75 L 250 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="255" y="42" width="135" height="66" rx="3" fill="rgba(181,18,32,0.18)" stroke="#E31B2D" />
            <text x="322" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">PUPPETEER PDF</text>
            <text x="322" y="88" textAnchor="middle" fill="#E8DDC6" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">INVOICE ENGINE</text>

            <path d="M 395 75 L 460 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="465" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="532" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">WHATSAPP SHARE</text>
            <text x="532" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">POSTGRESQL</text>
          </g>
        )}

        {projectId === 'op-07' && (
          <g stroke="rgba(244,240,237,0.45)" fill="none" strokeWidth="1.2">
            <rect x="45" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="112" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">RESUME PARSER</text>
            <text x="112" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">NLTK TOKENS</text>

            <path d="M 185 75 L 250 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="255" y="42" width="135" height="66" rx="3" fill="rgba(181,18,32,0.18)" stroke="#E31B2D" />
            <text x="322" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">TF-IDF ENGINE</text>
            <text x="322" y="88" textAnchor="middle" fill="#E8DDC6" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">SCIKIT-LEARN</text>

            <path d="M 395 75 L 460 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="465" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="532" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">SKILL-GAP</text>
            <text x="532" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">FASTAPI + MYSQL</text>
          </g>
        )}

        {projectId === 'op-08' && (
          <g stroke="rgba(244,240,237,0.45)" fill="none" strokeWidth="1.2">
            <rect x="45" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="112" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">WHISPER STT</text>
            <text x="112" y="88" textAnchor="middle" fill="#8A8181" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">FFMPEG AUDIO</text>

            <path d="M 185 75 L 250 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="255" y="42" width="135" height="66" rx="3" fill="rgba(181,18,32,0.18)" stroke="#E31B2D" />
            <text x="322" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">GROQ LLAMA 3.1</text>
            <text x="322" y="88" textAnchor="middle" fill="#E8DDC6" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">EVALUATION</text>

            <path d="M 395 75 L 460 75" stroke="#E31B2D" strokeDasharray="5 3" />
            <rect x="465" y="42" width="135" height="66" rx="3" fill="rgba(53,6,9,0.35)" />
            <text x="532" y="71" textAnchor="middle" fill="#F4F0ED" stroke="none" fontSize="10" fontFamily="Space Grotesk">DJANGO APP</text>
            <text x="532" y="88" textAnchor="middle" fill="#E31B2D" stroke="none" fontSize="8.5" fontFamily="JetBrains Mono">TEAM PROJECT</text>
          </g>
        )}
      </svg>
    </div>
  );
}
