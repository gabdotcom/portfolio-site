export type LabCategory = "Switching" | "Routing" | "Management" | "Security";

export type DeviceType =
  | "router"
  | "switch"
  | "pc"
  | "server"
  | "firewall"
  | "cloud";

export type LabTopologyNode = {
  id: string;
  type: DeviceType;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  details?: {
    model?: string;
    role?: string;
    interfaces?: string[];
  };
};

export type LabTopologyLink = {
  id: string;
  from: string;
  to: string;
  label?: string;
  kind: "access" | "trunk" | "routed" | "management" | "secure";
};

export type LabTopologyStep = {
  title: string;
  detail: string;
  activeNodes: string[];
  activeLinks: string[];
  blockedLinks: string[];
  blockedNodes: string[];
  tone: "accent" | "success" | "danger";
  animate: boolean;
  output?: string;
};

export type LabTopology = {
  nodes: LabTopologyNode[];
  links: LabTopologyLink[];
  steps: LabTopologyStep[];
};

export type LabMeta = {
  slug: string;
  title: string;
  summary: string;
  category: LabCategory;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  featured: boolean;
  featuredRank?: number;
  order: number;
  date: string;
  dateISO: string;
  tools: string[];
  tags: string[];
  githubPath: string;
  pktFile: string;
  configFile: string;
  screenshot: string;
};

export type LabCardData = {
  meta: LabMeta;
  topology: LabTopology;
};

export const categoryStyles: Record<
  LabCategory,
  { text: string; border: string; bg: string; dot: string; glow: string }
> = {
  Switching: {
    text: "text-cyan-300",
    border: "border-cyan-400/30",
    bg: "bg-cyan-400/10",
    dot: "bg-cyan-400",
    glow: "shadow-[0_0_24px_-8px_rgba(34,211,238,0.55)]",
  },
  Routing: {
    text: "text-emerald-300",
    border: "border-emerald-400/30",
    bg: "bg-emerald-400/10",
    dot: "bg-emerald-400",
    glow: "shadow-[0_0_24px_-8px_rgba(52,211,153,0.55)]",
  },
  Management: {
    text: "text-sky-300",
    border: "border-sky-400/30",
    bg: "bg-sky-400/10",
    dot: "bg-sky-400",
    glow: "shadow-[0_0_24px_-8px_rgba(56,189,248,0.55)]",
  },
  Security: {
    text: "text-amber-300",
    border: "border-amber-400/30",
    bg: "bg-amber-400/10",
    dot: "bg-amber-400",
    glow: "shadow-[0_0_24px_-8px_rgba(251,191,36,0.55)]",
  },
};
