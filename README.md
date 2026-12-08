# GAB//NET — Networking Portfolio

A curated portfolio for Gabriel's Cisco Packet Tracer labs. Five documented labs, each with an interactive topology walkthrough, the configuration, verification output, and the original `.pkt` file.

This site is the **curated front door**. The raw evidence — READMEs, configs, Packet Tracer saves, and commit history — lives in the separate [networking-labs-portfolio](https://github.com/gabdotcom/networking-labs-portfolio) archive.

## Stack

- **Next.js 16** (App Router, Cache Components, partial prefetching)
- **TypeScript** + **Tailwind CSS v4**
- **Motion** for page and interface animation
- **React Flow** (`@xyflow/react`) for the interactive topology viewer
- **MDX** (`next-mdx-remote`) + **Zod** for the lab write-ups and content validation

## Running locally

Node 24+ is recommended.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Useful scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run build       # production build
npm run start       # serve the production build
```

## Project structure

```text
content/labs/<slug>/      Lab content: lab.json, topology.json, README.md
public/labs/<slug>/       Lab artifacts: topology.png, configs, .pkt
src/app/                  Routes: /, /labs, /labs/[slug], /about, /contact
src/components/           UI, MDX renderer, React Flow viewer and nodes
src/components/topology/  Interactive topology viewer, device nodes, edges
src/lib/labs.ts           Server-only loader, Zod schemas, adjacent-lab logic
src/lib/lab-shared.ts     Client-safe lab types and category styles
src/lib/site.ts           Identity, contact links, navigation, canonical URL
```

## Content model

Every lab is a folder in `content/labs/<slug>/` with three files:

- **`lab.json`** — title, slug, category, difficulty, summary, date, tools, tags, `featured` flag, and the source folder in the GitHub archive.
- **`topology.json`** — devices, links, step-by-step walkthrough text, active/blocked paths, verification CLI output, and device facts for the inspector.
- **`README.md`** — the full write-up. It is rendered as MDX, so GFM tables, code blocks, and images all work.

The loader in `src/lib/labs.ts` validates each lab with Zod at build time. Adding a new lab is a content operation: create the three files, copy the assets into `public/labs/<slug>/`, and the listing, filters, sitemap, homepage (if `featured` is true), and routes pick it up automatically.

## Environment

The only optional variable is the canonical origin:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

It is used for metadata, Open Graph URLs, JSON-LD, `sitemap.xml`, and `robots.txt`. On Vercel it falls back to the automatically provided production deployment URL, so the site works without configuration; set it when a custom domain is attached.

## Deploying

The app is a standard Next.js project and can be imported into Vercel with no extra configuration. Build command `npm run build`, output handled automatically. For a custom domain later, add it in Vercel and update `NEXT_PUBLIC_SITE_URL`.

## Notes

- Packet Tracer labs are original practice artifacts. This site is not affiliated with Cisco.
- The topology viewer is built with React Flow and keeps its attribution visible.
- The resume and LinkedIn actions in `src/lib/site.ts` are conditional placeholders until those assets are available.
- Social previews use the static card at `public/og.png` (1200×630).
