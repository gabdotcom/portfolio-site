"use client";

import {
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
  type Edge,
  type EdgeProps,
} from "@xyflow/react";

import type { LabTopologyLink } from "@/lib/lab-shared";
import { cn } from "@/lib/utils";

export type TopologyEdgeState = "active" | "idle" | "blocked";

export type TopologyEdgeData = {
  label?: string;
  kind: LabTopologyLink["kind"];
  state: TopologyEdgeState;
};

export type TopologyFlowEdge = Edge<TopologyEdgeData, "topology">;

const kindColors: Record<LabTopologyLink["kind"], string> = {
  access: "#22d3ee",
  trunk: "#22d3ee",
  routed: "#34d399",
  management: "#38bdf8",
  secure: "#34d399",
};

const activeLabelStyles: Record<LabTopologyLink["kind"], string> = {
  access: "border-cyan-400/30 text-cyan-200",
  trunk: "border-cyan-400/35 text-cyan-200",
  routed: "border-emerald-400/30 text-emerald-200",
  management: "border-sky-400/30 text-sky-200",
  secure: "border-emerald-400/30 text-emerald-200",
};

export function TopologyEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<TopologyFlowEdge>) {
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    borderRadius: 12,
    offset: 22,
  });

  const kind = data?.kind ?? "access";
  const state = data?.state ?? "idle";
  const color = kindColors[kind];
  const isTrunk = kind === "trunk";

  const stroke =
    state === "active"
      ? color
      : state === "blocked"
        ? "#fb7185"
        : "rgba(148,163,184,0.2)";

  const strokeWidth = state === "active" ? (isTrunk ? 2.2 : 1.9) : 1.1;
  const strokeDasharray =
    state === "blocked" ? "5 5" : isTrunk && state !== "idle" ? "8 6" : undefined;

  const label = data?.label;
  const showLabel = Boolean(label) && (state !== "idle" || isTrunk);

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        style={{
          stroke,
          strokeWidth,
          strokeDasharray,
          opacity: state === "idle" ? 0.7 : 1,
          transition: "stroke 240ms ease, stroke-width 240ms ease, opacity 240ms ease",
        }}
      />

      {state === "active" ? (
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth={1.3}
          strokeLinecap="round"
          strokeDasharray="3 11"
          className="animate-dash-flow"
          style={{ opacity: 0.9 }}
        />
      ) : null}

      {showLabel && label ? (
        <EdgeLabelRenderer>
          <div
            className={cn(
              "pointer-events-none absolute rounded-sm border bg-[#050c12]/92 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.12em] backdrop-blur",
              state === "active" && activeLabelStyles[kind],
              state === "blocked" && "border-rose-400/35 text-rose-300",
              state === "idle" && "border-white/[0.08] text-slate-500",
            )}
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            }}
          >
            {state === "blocked" ? `× ${label}` : label}
          </div>
        </EdgeLabelRenderer>
      ) : null}
    </>
  );
}
