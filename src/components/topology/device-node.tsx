"use client";

import {
  Cloud,
  Monitor,
  Network,
  Router,
  Server,
  Shield,
} from "lucide-react";
import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";

import type { LabTopologyNode } from "@/lib/lab-shared";
import { cn } from "@/lib/utils";

export type DeviceNodeState = "active" | "idle" | "dimmed" | "blocked";

export type DeviceNodeData = {
  device: LabTopologyNode;
  state: DeviceNodeState;
  selected: boolean;
};

export type DeviceFlowNode = Node<DeviceNodeData, "device">;

const iconMap = {
  router: Router,
  switch: Network,
  pc: Monitor,
  server: Server,
  firewall: Shield,
  cloud: Cloud,
};

const typeStyles: Record<
  LabTopologyNode["type"],
  { icon: string; chip: string; label: string }
> = {
  router: {
    icon: "text-emerald-300",
    chip: "border-emerald-400/25 bg-emerald-400/[0.07]",
    label: "Router",
  },
  switch: {
    icon: "text-cyan-300",
    chip: "border-cyan-400/25 bg-cyan-400/[0.07]",
    label: "Switch",
  },
  pc: {
    icon: "text-slate-300",
    chip: "border-slate-400/20 bg-slate-400/[0.05]",
    label: "Host",
  },
  server: {
    icon: "text-violet-300",
    chip: "border-violet-400/25 bg-violet-400/[0.07]",
    label: "Server",
  },
  firewall: {
    icon: "text-amber-300",
    chip: "border-amber-400/25 bg-amber-400/[0.07]",
    label: "Firewall",
  },
  cloud: {
    icon: "text-sky-300",
    chip: "border-sky-400/25 bg-sky-400/[0.07]",
    label: "Cloud",
  },
};

const handlePositions = [
  { id: "top", position: Position.Top },
  { id: "right", position: Position.Right },
  { id: "bottom", position: Position.Bottom },
  { id: "left", position: Position.Left },
] as const;

export function DeviceNode({ data }: NodeProps<DeviceFlowNode>) {
  const { device, state, selected } = data;
  const Icon = iconMap[device.type];
  const styles = typeStyles[device.type];

  return (
    <div
      className={cn(
        "relative w-[178px] overflow-hidden rounded-md border bg-[#071019]/95 px-3 py-2.5 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.9)] backdrop-blur transition-all duration-300",
        state === "active" &&
          "border-cyan-400/35 shadow-[0_0_34px_-14px_rgba(34,211,238,0.55)]",
        state === "idle" && "border-white/[0.09] opacity-70",
        state === "dimmed" && "border-white/[0.05] opacity-35",
        state === "blocked" && "border-rose-400/40 opacity-70",
        selected && "ring-1 ring-cyan-300/60",
      )}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "grid size-8 shrink-0 place-items-center rounded-sm border",
            styles.chip,
            styles.icon,
          )}
        >
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate font-mono text-[10px] font-semibold tracking-[0.08em] text-slate-100">
            {device.label}
          </p>
          <p className="mt-0.5 truncate font-mono text-[8px] uppercase tracking-[0.1em] text-slate-500">
            {device.sublabel ?? styles.label}
          </p>
        </div>
        <span
          className={cn(
            "ml-auto size-1.5 shrink-0 rounded-full",
            state === "active" && "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]",
            state === "idle" && "bg-slate-600",
            state === "dimmed" && "bg-slate-700",
            state === "blocked" && "bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]",
          )}
        />
      </div>

      {state === "active" ? (
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
      ) : null}

      {handlePositions.map((handle) => (
        <Handle
          key={`s-${handle.id}`}
          id={`s-${handle.id}`}
          type="source"
          position={handle.position}
          className="!size-0.5 !min-h-0 !min-w-0 !border-0 !bg-transparent !opacity-0"
        />
      ))}
      {handlePositions.map((handle) => (
        <Handle
          key={`t-${handle.id}`}
          id={`t-${handle.id}`}
          type="target"
          position={handle.position}
          className="!size-0.5 !min-h-0 !min-w-0 !border-0 !bg-transparent !opacity-0"
        />
      ))}
    </div>
  );
}
