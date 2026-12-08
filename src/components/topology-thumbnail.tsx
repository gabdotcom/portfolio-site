import type { LabTopology, LabTopologyNode } from "@/lib/lab-shared";
import { cn } from "@/lib/utils";

const deviceColor: Record<LabTopologyNode["type"], string> = {
  router: "#34d399",
  switch: "#22d3ee",
  pc: "#a8b3c4",
  server: "#a78bfa",
  firewall: "#fbbf24",
  cloud: "#38bdf8",
};

function DeviceShape({ node }: { node: LabTopologyNode }) {
  const color = deviceColor[node.type];

  if (node.type === "router") {
    return (
      <g>
        <circle r="15" fill="#08141c" stroke={color} strokeWidth="1.8" />
        <path
          d="M-6-6l4-4m0 0-4 0m4 0 0 4M6 6l-4 4m0 0 4 0m-4 0 0-4M6-6l4-4m0 0-4 0m4 0 0 4M-6 6l-4 4m0 0 4 0m-4 0 0-4"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (node.type === "switch") {
    return (
      <g>
        <rect
          x="-20"
          y="-9.5"
          width="40"
          height="19"
          rx="2"
          fill="#08141c"
          stroke={color}
          strokeWidth="1.8"
        />
        <path d="M-13 3h5M-4 3h5M5 3h5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M-13-2h26" stroke={color} strokeOpacity="0.4" strokeWidth="1" />
      </g>
    );
  }

  if (node.type === "pc") {
    return (
      <g>
        <rect
          x="-14"
          y="-10.5"
          width="28"
          height="18"
          rx="2"
          fill="#0b1722"
          stroke={color}
          strokeWidth="1.6"
        />
        <path d="M-5 12h10M0 7.5v4.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    );
  }

  if (node.type === "firewall") {
    return (
      <g>
        <rect
          x="-14"
          y="-10.5"
          width="28"
          height="21"
          rx="2"
          fill="#0b1722"
          stroke={color}
          strokeWidth="1.6"
        />
        <path d="M-14-4h28M-14 3h28M-5-10.5v21M6-10.5v21" stroke={color} strokeOpacity="0.7" strokeWidth="1.1" />
      </g>
    );
  }

  return (
    <g>
      <circle r="14" fill="#08141c" stroke={color} strokeWidth="1.7" />
      <path d="M-6 2h12M-3-3h6" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export function TopologyThumbnail({
  topology,
  id,
  className,
}: {
  topology: LabTopology;
  id: string;
  className?: string;
}) {
  const byId = new Map(topology.nodes.map((node) => [node.id, node]));
  const gridId = `grid-${id}`;
  const glowId = `glow-${id}`;

  return (
    <svg
      viewBox="0 0 900 540"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id={gridId} width="42" height="42" patternUnits="userSpaceOnUse">
          <path d="M42 0H0V42" fill="none" stroke="rgba(148,163,184,0.09)" strokeWidth="1" />
        </pattern>
        <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="900" height="540" fill="#060d14" />
      <rect width="900" height="540" fill={`url(#${gridId})`} />
      <ellipse cx="450" cy="270" rx="380" ry="220" fill="rgba(34,211,238,0.025)" />

      <g transform="translate(450 270) scale(1.15) translate(-450 -270)">
        {topology.links.map((link) => {
          const from = byId.get(link.from);
          const to = byId.get(link.to);
          if (!from || !to) return null;

          const isTrunk = link.kind === "trunk";
          const isSecure = link.kind === "secure";

          return (
            <g key={link.id}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={
                  isTrunk
                    ? "rgba(34,211,238,0.48)"
                    : isSecure
                      ? "rgba(52,211,153,0.44)"
                      : "rgba(148,163,184,0.28)"
                }
                strokeWidth={isTrunk ? 2.2 : 1.7}
                strokeDasharray={isTrunk ? "5 5" : undefined}
              />
              {isTrunk ? (
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="rgba(34,211,238,0.8)"
                  strokeWidth="2.2"
                  strokeDasharray="3 9"
                  className="animate-dash-flow opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              ) : null}
            </g>
          );
        })}

        {topology.nodes.map((node) => (
          <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
            <circle
              r={node.type === "switch" ? 28 : 22}
              fill="rgba(34,211,238,0.05)"
              stroke="rgba(34,211,238,0.14)"
              strokeWidth="1"
              className="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <g filter={`url(#${glowId})`}>
              <DeviceShape node={node} />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
