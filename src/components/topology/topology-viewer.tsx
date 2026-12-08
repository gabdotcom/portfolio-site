"use client";

import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Info, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  DeviceNode,
  type DeviceFlowNode,
  type DeviceNodeState,
} from "@/components/topology/device-node";
import {
  TopologyEdge,
  type TopologyEdgeState,
  type TopologyFlowEdge,
} from "@/components/topology/topology-edge";
import type {
  LabTopology,
  LabTopologyNode,
  LabTopologyStep,
} from "@/lib/lab-shared";
import { cn } from "@/lib/utils";

const nodeTypes = { device: DeviceNode };
const edgeTypes = { topology: TopologyEdge };

const toneStyles: Record<
  LabTopologyStep["tone"],
  { dot: string; text: string; label: string }
> = {
  accent: {
    dot: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]",
    text: "text-cyan-300",
    label: "path trace",
  },
  success: {
    dot: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]",
    text: "text-emerald-300",
    label: "verified",
  },
  danger: {
    dot: "bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]",
    text: "text-rose-300",
    label: "blocked",
  },
};

function getEdgeHandles(from: LabTopologyNode, to: LabTopologyNode) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;

  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx >= 0
      ? { sourceHandle: "s-right", targetHandle: "t-left" }
      : { sourceHandle: "s-left", targetHandle: "t-right" };
  }

  return dy >= 0
    ? { sourceHandle: "s-bottom", targetHandle: "t-top" }
    : { sourceHandle: "s-top", targetHandle: "t-bottom" };
}

/**
 * On narrow screens the full topology fits at a zoom level where the device
 * labels are unreadable. Refit the camera to the active path on each step (and
 * to the inspected device), while leaving desktop viewports untouched.
 */
function TopologyCamera({
  topology,
  step,
  selectedId,
  reduceMotion,
}: {
  topology: LabTopology;
  step: LabTopologyStep;
  selectedId: string | null;
  reduceMotion: boolean | null;
}) {
  const { fitView } = useReactFlow<DeviceFlowNode, TopologyFlowEdge>();
  const hasMounted = useRef(false);

  const focusIds = useMemo(() => {
    if (selectedId) return [selectedId];

    const ids = [...step.activeNodes, ...step.blockedNodes];
    return ids.length ? ids : topology.nodes.map((node) => node.id);
  }, [selectedId, step, topology.nodes]);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 1023px)").matches) return;

    const delay = hasMounted.current ? 60 : 340;
    hasMounted.current = true;

    const timer = window.setTimeout(() => {
      void fitView({
        nodes: focusIds.map((id) => ({ id })),
        padding: selectedId ? "10%" : "4%",
        minZoom: 0.3,
        maxZoom: selectedId ? 1.05 : 0.9,
        duration: reduceMotion ? 0 : 520,
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [fitView, focusIds, reduceMotion, selectedId]);

  return null;
}

export function TopologyViewer({
  topology,
  title,
}: {
  topology: LabTopology;
  title: string;
}) {
  const reduceMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<"walkthrough" | "device">("walkthrough");

  const steps = topology.steps;
  const step = steps[Math.min(stepIndex, steps.length - 1)];

  const nodes = useMemo<DeviceFlowNode[]>(() => {
    return topology.nodes.map((device) => {
      let state: DeviceNodeState;
      if (step.blockedNodes.includes(device.id)) {
        state = "blocked";
      } else if (step.activeNodes.length === 0) {
        state = "idle";
      } else if (step.activeNodes.includes(device.id)) {
        state = "active";
      } else {
        state = "dimmed";
      }

      return {
        id: device.id,
        type: "device" as const,
        position: { x: device.x, y: device.y },
        data: {
          device,
          state,
          selected: selectedId === device.id,
        },
        draggable: false,
        focusable: true,
      };
    });
  }, [topology.nodes, step, selectedId]);

  const edges = useMemo<TopologyFlowEdge[]>(() => {
    const byId = new Map(topology.nodes.map((node) => [node.id, node]));

    return topology.links.flatMap((link) => {
      const from = byId.get(link.from);
      const to = byId.get(link.to);
      if (!from || !to) return [];

      let state: TopologyEdgeState;
      if (step.blockedLinks.includes(link.id)) {
        state = "blocked";
      } else if (step.activeLinks.includes(link.id)) {
        state = "active";
      } else {
        state = "idle";
      }

      return [
        {
          id: link.id,
          source: link.from,
          target: link.to,
          type: "topology" as const,
          ...getEdgeHandles(from, to),
          data: {
            label: link.label,
            kind: link.kind,
            state,
          },
          zIndex: state === "active" || state === "blocked" ? 10 : 0,
          selectable: false,
          focusable: false,
        },
      ];
    });
  }, [topology.nodes, topology.links, step]);

  const selectedDevice = topology.nodes.find(
    (device) => device.id === selectedId,
  );

  const activeStep = toneStyles[step.tone];

  return (
    <div
      className="hud-frame overflow-hidden rounded-lg border border-white/[0.08] bg-[#060d14]"
      aria-label={`Interactive topology for ${title}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            Interactive topology
          </span>
          <span className="hidden font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600 sm:inline">
            {topology.nodes.length} devices · {topology.links.length} links
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="size-1 rounded-full bg-cyan-400" />
            access
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-px w-4 border-t border-dashed border-cyan-400/80" />
            trunk
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1 rounded-full bg-emerald-400" />
            routed
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="relative border-b border-white/[0.07] lg:border-b-0 lg:border-r">
          <div
            className="topology-canvas h-[420px] sm:h-[500px] lg:h-[560px]"
            role="application"
            aria-label="Network topology canvas. Click a device to inspect it."
          >
            <ReactFlowProvider>
              <ReactFlow<DeviceFlowNode, TopologyFlowEdge>
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                nodeOrigin={[0.5, 0.5]}
                fitView
                fitViewOptions={{ padding: "5%" }}
                minZoom={0.35}
                maxZoom={1.6}
                nodesDraggable={false}
                nodesConnectable={false}
                edgesReconnectable={false}
                zoomOnScroll={false}
                zoomOnPinch
                panOnScroll={false}
                zoomOnDoubleClick={false}
                deleteKeyCode={null}
                onNodeClick={(_, node) => {
                  setSelectedId(node.id);
                  setView("device");
                }}
                onPaneClick={() => setSelectedId(null)}
              >
                <Background
                  variant={BackgroundVariant.Dots}
                  gap={24}
                  size={1}
                  color="rgba(148,163,184,0.16)"
                />
                <Controls
                  position="top-right"
                  showInteractive={false}
                  aria-label="Topology zoom controls"
                />
                <TopologyCamera
                  topology={topology}
                  step={step}
                  selectedId={view === "device" ? selectedId : null}
                  reduceMotion={reduceMotion}
                />
              </ReactFlow>
            </ReactFlowProvider>
          </div>

          <div className="pointer-events-none absolute left-3 top-3 z-10 hidden items-center gap-3 rounded-sm border border-white/[0.08] bg-[#04090d]/85 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500 backdrop-blur sm:flex">
            <span className="flex items-center gap-1.5">
              <span className="h-px w-4 bg-cyan-400" />
              active
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-px w-4 border-t border-dashed border-rose-400" />
              blocked
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-px w-4 bg-slate-600" />
              idle
            </span>
          </div>

          <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.07] bg-[#04090d]/85 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500 backdrop-blur">
            <Info className="size-3 text-cyan-400/70" />
            Click a device to inspect
          </div>
        </div>

        <div className="flex min-h-[440px] flex-col bg-[#050b11]/60">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setView("walkthrough")}
                className={cn(
                  "rounded-sm px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] transition-colors",
                  view === "walkthrough"
                    ? "bg-cyan-400/10 text-cyan-300"
                    : "text-slate-500 hover:text-slate-300",
                )}
              >
                Walkthrough
              </button>
              <button
                type="button"
                onClick={() => {
                  if (selectedId) setView("device");
                }}
                disabled={!selectedId}
                className={cn(
                  "rounded-sm px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] transition-colors disabled:cursor-not-allowed disabled:opacity-35",
                  view === "device"
                    ? "bg-cyan-400/10 text-cyan-300"
                    : "text-slate-500 hover:text-slate-300",
                )}
              >
                Device
              </button>
            </div>
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
              {String(stepIndex + 1).padStart(2, "0")} /{" "}
              {String(steps.length).padStart(2, "0")}
            </span>
          </div>

          {view === "device" && selectedDevice ? (
            <DevicePanel
              device={selectedDevice}
              active={step.activeNodes.includes(selectedDevice.id)}
              blocked={step.blockedNodes.includes(selectedDevice.id)}
              onClose={() => setView("walkthrough")}
            />
          ) : (
            <div className="flex flex-1 flex-col">
              <div className="p-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={stepIndex}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                  >
                    <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em]">
                      <span className={cn("size-1.5 rounded-full", activeStep.dot)} />
                      <span className={activeStep.text}>
                        {activeStep.label}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-500">
                        step {String(stepIndex + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-balance font-display text-lg font-semibold tracking-[-0.02em] text-slate-100">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-slate-400">
                      {step.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="border-t border-white/[0.06] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">
                    verification output
                  </span>
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      step.tone === "danger" ? "bg-rose-400" : "bg-emerald-400",
                    )}
                  />
                </div>
                <div className="mt-2 max-h-[180px] overflow-auto rounded-sm border border-white/[0.07] bg-[#03070b] p-3">
                  <pre className="whitespace-pre-wrap font-mono text-[10px] leading-[1.75] text-slate-400">
                    {step.output ?? "No CLI output captured for this step."}
                  </pre>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/[0.07] p-3">
                <button
                  type="button"
                  onClick={() => setStepIndex((value) => Math.max(0, value - 1))}
                  disabled={stepIndex === 0}
                  className="inline-flex items-center gap-1 rounded-sm px-1.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Previous step"
                >
                  <ChevronLeft className="size-3" />
                  Prev
                </button>

                <div className="flex items-center gap-1">
                  {steps.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setStepIndex(index)}
                      aria-label={`Go to step ${index + 1}: ${item.title}`}
                      aria-current={index === stepIndex ? "step" : undefined}
                      className={cn(
                        "grid size-5 place-items-center rounded-sm border font-mono text-[8px] transition-colors",
                        index === stepIndex
                          ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                          : "border-white/[0.07] text-slate-600 hover:border-cyan-400/20 hover:text-slate-300",
                      )}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setStepIndex((value) => Math.min(steps.length - 1, value + 1))
                  }
                  disabled={stepIndex === steps.length - 1}
                  className="inline-flex items-center gap-1 rounded-sm px-1.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Next step"
                >
                  Next
                  <ChevronRight className="size-3" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DevicePanel({
  device,
  active,
  blocked,
  onClose,
}: {
  device: LabTopologyNode;
  active: boolean;
  blocked: boolean;
  onClose: () => void;
}) {
  const status = blocked ? "blocked" : active ? "active in this step" : "idle";

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex-1 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">
              device inspector
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-slate-100">
              {device.label}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-7 place-items-center rounded-sm border border-white/[0.08] text-slate-500 transition-colors hover:border-cyan-400/30 hover:text-cyan-300"
            aria-label="Close device inspector"
          >
            <X className="size-3.5" />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded-sm border border-white/[0.08] bg-white/[0.02] px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-400">
            {device.type}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em]",
              blocked
                ? "border-rose-400/25 bg-rose-400/[0.07] text-rose-300"
                : active
                  ? "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300"
                  : "border-white/[0.07] bg-white/[0.02] text-slate-500",
            )}
          >
            <span
              className={cn(
                "size-1 rounded-full",
                blocked ? "bg-rose-400" : active ? "bg-emerald-400" : "bg-slate-600",
              )}
            />
            {status}
          </span>
        </div>

        <dl className="mt-5 space-y-3.5">
          {device.details?.model ? (
            <div>
              <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                model
              </dt>
              <dd className="mt-1 text-[13px] text-slate-300">
                {device.details.model}
              </dd>
            </div>
          ) : null}
          {device.details?.role ? (
            <div>
              <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                role
              </dt>
              <dd className="mt-1 text-[13px] text-slate-300">
                {device.details.role}
              </dd>
            </div>
          ) : null}
          {device.details?.interfaces?.length ? (
            <div>
              <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                interfaces / config
              </dt>
              <dd className="mt-2 space-y-1">
                {device.details.interfaces.map((item) => (
                  <span
                    key={item}
                    className="block rounded-sm border border-white/[0.06] bg-[#03070b] px-2 py-1.5 font-mono text-[9px] leading-relaxed text-slate-400"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="border-t border-white/[0.07] p-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 rounded-sm px-1.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-cyan-300"
        >
          <ChevronLeft className="size-3" />
          Back to walkthrough
        </button>
      </div>
    </div>
  );
}
