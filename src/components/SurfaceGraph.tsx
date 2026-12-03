import { site } from "../data/site";
import { useCairoTime } from "../hooks/useUi";

const nodes = [
  { id: "scope", x: 122, y: 92, label: "SCOPE" },
  { id: "map", x: 452, y: 108, label: "MAP" },
  { id: "test", x: 112, y: 312, label: "TEST" },
  { id: "report", x: 448, y: 304, label: "REPORT" },
  { id: "recon", x: 282, y: 44, label: "RECON" },
];

const hub = { x: 282, y: 202 };

/** A deliberately abstract security-research workflow — conceptual, not a tested target. */
export function SurfaceGraph() {
  const time = useCairoTime();

  return (
    <div className="relative">
      <div className="card overflow-hidden shadow-[0_40px_120px_-60px_rgba(0,229,160,0.35)]">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="flex items-center gap-2 whitespace-nowrap font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted sm:text-[0.6rem] sm:tracking-[0.18em]">
            <span className="h-1.5 w-1.5 rounded-full bg-accent/90 shadow-[0_0_8px_rgba(0,229,160,0.6)]" />
            security research workflow
          </span>
          <span className="whitespace-nowrap font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted/70 sm:text-[0.6rem] sm:tracking-[0.18em]">
            {site.location.split(",")[0]} · {time || "--:--"}
          </span>
        </div>

        <div className="dot-grid relative bg-panel/30">
          <svg
            viewBox="0 0 560 400"
            className="block h-auto w-full"
            role="img"
            aria-label="Conceptual visualization of a security research workflow: reconnaissance, scoping, attack-surface mapping, testing and reporting around a central research node. It does not represent any specific application or tested target."
          >
            <defs>
              <linearGradient id="scan-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00E5A0" stopOpacity="0" />
                <stop offset="55%" stopColor="#00E5A0" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#00E5A0" stopOpacity="0" />
              </linearGradient>
              <clipPath id="graph-clip">
                <rect x="0" y="0" width="560" height="400" />
              </clipPath>
            </defs>

            <g clipPath="url(#graph-clip)">
              <g className="scan-sweep" opacity="0.7" aria-hidden="true">
                <rect x="0" y="0" width="560" height="46" fill="url(#scan-gradient)" />
              </g>

              {/* boundary of the mapped surface */}
              <path
                d={`M ${nodes[0].x} ${nodes[0].y} L ${nodes[1].x} ${nodes[1].y} L ${nodes[3].x} ${nodes[3].y} L ${nodes[2].x} ${nodes[2].y} Z`}
                fill="none"
                stroke="#1b2330"
                strokeWidth="1"
                strokeDasharray="2 6"
              />

              {/* hub edges */}
              {nodes.map((node) => (
                <line
                  key={`edge-${node.id}`}
                  x1={hub.x}
                  y1={hub.y}
                  x2={node.x}
                  y2={node.y}
                  stroke="#232c3a"
                  strokeWidth="1"
                />
              ))}

              {/* traced workflow path */}
              <path
                d={`M ${hub.x} ${hub.y} L ${nodes[4].x} ${nodes[4].y} L ${nodes[0].x} ${nodes[0].y}`}
                fill="none"
                stroke="#00E5A0"
                strokeOpacity="0.55"
                strokeWidth="1.2"
                className="dash-travel"
              />

              {/* orbit rings */}
              <circle cx={hub.x} cy={hub.y} r="58" fill="none" stroke="#1a222d" strokeDasharray="1 7" />
              <circle
                cx={hub.x}
                cy={hub.y}
                r="74"
                fill="none"
                stroke="#00E5A0"
                strokeOpacity="0.1"
                strokeDasharray="24 180"
                className="orbit-spin"
              />

              {/* hub */}
              <circle cx={hub.x} cy={hub.y} r="42" fill="rgba(13,17,23,0.9)" stroke="#26303d" />
              <circle cx={hub.x} cy={hub.y} r="34" fill="#0d1117" stroke="#202833" />
              <text
                x={hub.x}
                y={hub.y + 3}
                textAnchor="middle"
                fill="#F0F3F6"
                fontSize="7.8"
                letterSpacing="1.8"
                fontFamily="ui-monospace, Menlo, Consolas, monospace"
              >
                RESEARCH
              </text>

              {nodes.map((node, index) => (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="9"
                    fill="none"
                    stroke="#00E5A0"
                    strokeOpacity="0.28"
                    className="node-pulse"
                    style={{ animationDelay: `${index * 0.55}s` }}
                  />
                  <circle cx={node.x} cy={node.y} r="3" fill="#00E5A0" />
                  <text
                    x={node.x}
                    y={node.y + 22}
                    textAnchor="middle"
                    fill="#929BA8"
                    fontSize="8.5"
                    letterSpacing="1.8"
                    fontFamily="ui-monospace, Menlo, Consolas, monospace"
                  >
                    {node.label}
                  </text>
                </g>
              ))}

              {/* corner brackets */}
              <g stroke="#2a3542" strokeWidth="1" fill="none">
                <path d="M18 34V18h16" />
                <path d="M526 18h16v16" />
                <path d="M18 366v16h16" />
                <path d="M542 366v16h-16" />
              </g>
            </g>
          </svg>
        </div>

        <div className="grid grid-cols-3 border-t border-line">
          {[
            ["01", "Recon"],
            ["02", "Test"],
            ["03", "Report"],
          ].map(([index, label], position) => (
            <div
              key={label}
              className={`flex items-center justify-center gap-2 px-2 py-3 ${
                position < 2 ? "border-r border-line" : ""
              }`}
            >
              <span className="font-mono text-[0.55rem] text-accent/70">{index}</span>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2 px-1">
        <span className="h-px w-5 bg-line" aria-hidden="true" />
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted/80">
          Conceptual workflow · not a tested target
        </span>
      </div>
    </div>
  );
}
