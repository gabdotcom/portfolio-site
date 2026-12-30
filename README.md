# GAB//NET - Networking Portfolio

A curated portfolio for Gabriel Reyes, a BSIT graduate in Legazpi City targeting entry-level NOC and network operations roles. The site presents Cisco Packet Tracer labs with topology walkthroughs, configurations, verification output, and the original `.pkt` files.

Live site: [gabriel-reyes.vercel.app](https://gabriel-reyes.vercel.app)

This site is the curated front door. The raw evidence, including lab READMEs, configs, topology diagrams, and commit history, lives in the separate [networking-labs-portfolio](https://github.com/gabdotcom/networking-labs-portfolio) archive. The `.pkt` downloads are hosted on this site under `public/labs/` because the archive does not store binary saves.

## Stack

- **Next.js 16** (App Router, Cache Components, partial prefetching)
- **TypeScript** + **Tailwind CSS v4**
- **Motion** for page and interface animation
- **React Flow** (`@xyflow/react`) for the interactive topology viewer
- **MDX** (`next-mdx-remote`) + **Zod** for the lab write-ups and content validation
- **PDFKit** for the downloadable ATS resume

## Running locally

Node 24+ is recommended.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

```bash
npm run resume      # legacy PDFKit generator; do not run, it overwrites the live resume
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run build       # production build
npm run start       # serve the production build
```

## Project structure

```text
content/labs/<slug>/       Lab content: lab.json, topology.json, README.md
content/resume/ats.json    Legacy source for the retired PDFKit resume generator
public/labs/<slug>/        Lab artifacts: topology.png, configs, .pkt
public/resume/             Live resume PDF served at /resume/gabriel-reyes-resume.pdf
scripts/generate-resume.mjs Retired PDFKit generator (do not run; overwrites the live resume)
src/app/                   Routes: /, /labs, /labs/[slug], /about, /contact, /cv, /cv/target
src/components/            UI, MDX renderer, React Flow viewer and nodes
src/components/topology/   Interactive topology viewer, device nodes, edges
src/lib/labs.ts            Server-only loader, Zod schemas, adjacent-lab logic
src/lib/lab-shared.ts      Client-safe lab types and category styles
src/lib/profile.ts         Experience, education, skills, certifications, timeline
src/lib/career.ts          2027 target resume, planned projects, roadmap
src/lib/site.ts            Identity, contact links, navigation, canonical URL
```

## Content model

Every lab is a folder in `content/labs/<slug>/` with three files:

- **`lab.json`** - title, slug, category, difficulty, summary, display date, ISO date for JSON-LD, tools, tags, `featured` flag, and the source folder in the GitHub archive.
- **`topology.json`** - devices, links, step-by-step walkthrough text, active/blocked paths, verification CLI output, and device facts for the inspector.
- **`README.md`** - the full write-up, synced from the archive. It is rendered as MDX, so GFM tables, images, and code blocks all work. The loader rewrites `topology.png`, `configs.txt`, `lab.pkt`, and sibling `../<slug>/` links to site routes.

The loader in `src/lib/labs.ts` validates each lab with Zod at build time. Adding a new lab is a content operation: create the three files, copy the assets into `public/labs/<slug>/`, and the listing, filters, sitemap, homepage (if `featured` is true), and routes pick it up automatically. READMEs are copied from the archive and re-checked against the punctuation and copy rules in `CONTEXT.md`.

## Resume

Every Download CV button points to `/resume/gabriel-reyes-resume.pdf` through `site.resumeUrl` in `src/lib/site.ts`, and the file lives at `public/resume/gabriel-reyes-resume.pdf`.

- One A4 page, single column, text-based.
- The current live file is the Google Docs export `main-resume.pdf` (104 KB), copied over `public/resume/gabriel-reyes-resume.pdf`.
- To swap it again, copy the new export over `public/resume/gabriel-reyes-resume.pdf`, then check it with `pdfinfo` and `pdftotext`.
- The old PDFKit generator (`scripts/generate-resume.mjs` and `content/resume/ats.json`, run with `npm run resume`) is retired. Do not run `npm run resume` unless you intend to replace the live resume with the older generated version.

The `/cv` page is the visual web version for humans. It has the ATS PDF download and links to `/cv/target`.

`/cv/target` is a 2027 planning draft. It shows the CCNA target, the projects Gabriel plans to build, and the roadmap: sit CCNA v1.1 by its last test day on Feb 2, 2027, fall back to v2.0 after that, and apply for NOC roles in parallel. It is marked as planned, not completed, and is excluded from search engines with `noindex, nofollow`. Do not treat it as a current resume.

## Deployment

The repository is connected to Vercel. Pushes to `main` deploy to production. Other branches get preview URLs, so larger changes can be tested on a phone before merging.

No environment variables are required. The site falls back to Vercel's production URL for metadata, Open Graph, the sitemap, and `robots.txt`. Set `NEXT_PUBLIC_SITE_URL` only when a custom domain is attached.

The lab archive is a separate public repository. Keep `/home/yel/Documents/networking-labs-portfolio` untouched as the clean source archive.

## Notes

- Packet Tracer labs are original practice artifacts. This site is not affiliated with Cisco.
- The topology viewer is built with React Flow and keeps its attribution visible.
- The ATS PDF is generated locally and committed. The old headless Chrome print-to-PDF process is retired.
- Social previews use the static card at `public/og.png` (1200x630).
