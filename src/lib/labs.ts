import "server-only";

import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

import type {
  LabCategory,
  LabMeta,
  LabTopology,
} from "@/lib/lab-shared";
import { site } from "@/lib/site";

const LABS_DIR = path.join(process.cwd(), "content", "labs");

const categorySchema = z.enum([
  "Switching",
  "Routing",
  "Management",
  "Security",
]);

const labMetaSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  category: categorySchema,
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  featured: z.boolean().default(false),
  featuredRank: z.number().optional(),
  order: z.number(),
  date: z.string(),
  dateISO: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tools: z.array(z.string()),
  tags: z.array(z.string()),
  githubPath: z.string(),
  pktFile: z.string().default("lab.pkt"),
  configFile: z.string().default("configs.txt"),
  screenshot: z.string().default("topology.png"),
});

const deviceTypeSchema = z.enum([
  "router",
  "switch",
  "pc",
  "server",
  "firewall",
  "cloud",
]);

export const topologySchema = z.object({
  nodes: z.array(
    z.object({
      id: z.string(),
      type: deviceTypeSchema,
      label: z.string(),
      sublabel: z.string().optional(),
      x: z.number(),
      y: z.number(),
      details: z
        .object({
          model: z.string().optional(),
          role: z.string().optional(),
          interfaces: z.array(z.string()).optional(),
        })
        .optional(),
    }),
  ),
  links: z.array(
    z.object({
      id: z.string(),
      from: z.string(),
      to: z.string(),
      label: z.string().optional(),
      kind: z
        .enum(["access", "trunk", "routed", "management", "secure"])
        .default("access"),
    }),
  ),
  steps: z
    .array(
      z.object({
        title: z.string(),
        detail: z.string(),
        activeNodes: z.array(z.string()).default([]),
        activeLinks: z.array(z.string()).default([]),
        blockedLinks: z.array(z.string()).default([]),
        blockedNodes: z.array(z.string()).default([]),
        tone: z.enum(["accent", "success", "danger"]).default("accent"),
        animate: z.boolean().default(true),
        output: z.string().optional(),
      }),
    )
    .min(1),
});

export type Lab = {
  meta: LabMeta;
  content: string;
  topology: LabTopology;
  githubUrl: string;
  sourceUrl: string;
  pktUrl: string;
  configUrl: string;
  screenshotUrl: string;
};

function readLab(slug: string): Lab {
  const dir = path.join(LABS_DIR, slug);

  const meta = labMetaSchema.parse(
    JSON.parse(fs.readFileSync(path.join(dir, "lab.json"), "utf8")),
  );

  const topology = topologySchema.parse(
    JSON.parse(fs.readFileSync(path.join(dir, "topology.json"), "utf8")),
  );

  let content = fs.readFileSync(path.join(dir, "README.md"), "utf8");

  // The page supplies its own title and interactive topology, so drop the
  // duplicated H1 from the GitHub README.
  content = content.replace(/^#\s+.+\n+/, "");

  // README assets live next to the README on GitHub, but are served from
  // /public/labs/<slug>/ on the website.
  content = content.replace(
    /\]\((?:\.\/)?(topology\.png|configs\.txt|lab\.pkt)\)/g,
    `](/labs/${slug}/$1)`,
  );

  // Sibling-lab links like ../ssh-remote-management/ are relative to the
  // archive folder on GitHub; point them at the site routes instead.
  content = content.replace(
    /\]\(\.\.\/([a-z0-9-]+)\/?\)/g,
    "](/labs/$1)",
  );

  return {
    meta,
    content,
    topology,
    githubUrl: `${site.labRepo}/tree/main/${meta.githubPath}`,
    sourceUrl: `${site.labRepo}/blob/main/${meta.githubPath}/README.md`,
    pktUrl: `/labs/${slug}/${meta.pktFile}`,
    configUrl: `/labs/${slug}/${meta.configFile}`,
    screenshotUrl: `/labs/${slug}/${meta.screenshot}`,
  };
}

let cachedLabs: Lab[] | null = null;

export function getAllLabs(): Lab[] {
  if (cachedLabs) return cachedLabs;

  const slugs = fs
    .readdirSync(LABS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((slug) =>
      fs.existsSync(path.join(LABS_DIR, slug, "lab.json")),
    );

  cachedLabs = slugs
    .map(readLab)
    .sort((a, b) => a.meta.order - b.meta.order);

  return cachedLabs;
}

export function getLab(slug: string): Lab | undefined {
  return getAllLabs().find((lab) => lab.meta.slug === slug);
}

export function getFeaturedLabs(): Lab[] {
  return getAllLabs()
    .filter((lab) => lab.meta.featured)
    .sort(
      (a, b) =>
        (a.meta.featuredRank ?? 99) - (b.meta.featuredRank ?? 99),
    );
}

export function getLabCategories(): LabCategory[] {
  return [...new Set(getAllLabs().map((lab) => lab.meta.category))];
}

export function getAdjacentLabs(slug: string) {
  const labs = getAllLabs();
  const index = labs.findIndex((lab) => lab.meta.slug === slug);

  return {
    previous: index > 0 ? labs[index - 1] : null,
    next: index >= 0 && index < labs.length - 1 ? labs[index + 1] : null,
  };
}

