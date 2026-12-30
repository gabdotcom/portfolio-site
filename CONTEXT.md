# Gabriel Reyes Portfolio - Project Context

Last updated: 2026-12-31
Repository: `/home/yel/Documents/portfolio-site`
Remote: `https://github.com/gabdotcom/portfolio-site.git`
Live site: `https://gabriel-reyes.vercel.app`
Branch: `main`, tracking `origin/main`
Dev server: not running
Stack: Next.js 16.5.1 (Turbopack, Cache Components), React 19.3.1, Tailwind CSS 4, Motion, React Flow, MDX, PDFKit

## What this is

A personal portfolio for Gabriel Reyes, a BSIT graduate in Legazpi City targeting entry-level NOC and network operations roles in Metro Manila.

The homepage leads with a portrait, name, positioning, and CV download. The documented Cisco Packet Tracer labs are the proof of work. The site should feel like a working engineer's portfolio, not a generic template.

## Non-negotiables

- Never modify `/home/yel/Documents/networking-labs-portfolio`. It is the clean source archive and must stay untouched on `main`.
- Keep the dark neon/cyber direction, blue accent (`#38bdf8`), motion, interactive topology viewer, and walkthrough player.
- GitHub is the source of truth. Vercel auto-deploys pushes to `main`; use branches for larger changes and test the preview URL before merging.
- `public/images/gabriel-reyes-graduation.jpg` is the current portrait. The old `public/images/gabriel-reyes.jpg` is unused. Swapping the portrait again should not require layout changes.
- Never host the original `resume.pdf`. It is truncated, helpdesk-focused, and has bad metadata.
- Target NOC and network operations. Do not position for helpdesk.
- Keep changes consistent with the existing structure, naming, and visual language.
- Do not reintroduce em dashes, lab counts, or the AI-sounding copy listed below.

## Identity and contact

| Field | Value |
| --- | --- |
| Site name | Gabriel Reyes |
| Legal name | Gabriel Cano Reyes |
| Email | gabreyes.tech@gmail.com |
| Phone | +63 962 530 1194 |
| Location | Legazpi City, Philippines |
| LinkedIn | https://www.linkedin.com/in/gabriel-reyes-a7643a41a/ |
| GitHub | https://github.com/gabdotcom |
| Lab archive | https://github.com/gabdotcom/networking-labs-portfolio |
| Live site | https://gabriel-reyes.vercel.app |
| CV PDF | `/resume/gabriel-reyes-resume.pdf` (one-page Google Docs export, current resume) |
| CV page | `/cv` |
| Target resume | `/cv/target` (noindex planning draft for 2027) |
| Availability | Open to entry-level NOC and network operations roles; open to shifting and night schedules |
| Certification | CCNA 200-301 in progress. Plan: sit v1.1 by its last test day, Feb 2, 2027; fall back to v2.0 from Feb 3, 2027. |
| Education | BS Information Technology, Divine Word College of Legazpi, graduated June 2026 |

## Routes

- `/` - homepage
- `/labs` - lab archive
- `/labs/[slug]` - lab detail with topology viewer and walkthrough player
- `/about` - background, experience, process, current focus
- `/contact` - contact channels
- `/cv` - visual CV page with the ATS PDF download
- `/cv/target` - 2027 target resume and roadmap, `noindex, nofollow`
- `/resume/gabriel-reyes-resume.pdf` - one-page A4 resume PDF (current Google Docs export)
- `/og.png` - 1200x630 social card
- `/sitemap.xml`, `/robots.txt`

## Revision 2 status

### Done

1. Opening animation
   - Full-screen link-up intro on the first visit in a browser session.
   - Three nodes, a drawing line, a traveling pulse, and a `LINK UP` status.
   - Panels split and slide away onto a settled hero, with no second entrance.
   - `sessionStorage` key `gr-intro-seen` prevents replay.
   - Click, Escape, Enter, or Space skips it.
   - `prefers-reduced-motion: reduce` skips it entirely.
   - A 3-second failsafe removes `data-intro` if hydration fails, so content cannot stay hidden.
   - `suppressHydrationWarning` on `<html>` keeps the pre-hydration attribute from logging a mismatch.

2. One-line hero name
   - `Gabriel Reyes` renders on one line with a responsive `clamp(2.35rem, 7vw, 5.2rem)`.
   - `Reyes` uses the blue accent.

3. Header and nav
   - Removed `Open to entry-level NOC roles` from desktop and mobile.
   - Kept Labs, Experience, About, Contact, and Download CV.
   - Removed the empty status row from the mobile menu.
   - The brand name and mark use a plain link to `/`, so clicking either one does a full refresh back to the homepage and resets scroll to the top.

4. Hero meta row
   - Removed `5 documented labs` and the Network icon.
   - Increased from 9px to 11px with larger icons.
   - Split into two groups: location and CCNA study, then email, LinkedIn, and GitHub.
   - Removed the hero status pill. Availability remains in the positioning copy and final CTA.

5. Portrait card
   - Removed the location chip, `Network operations`, and `CCNA track`.
   - Added animated signal bars with `LINK ACTIVE`, plus `GR / 2026`.
   - Kept corner brackets and added a subtle scan line.
   - LinkedIn button is larger and visible on mobile.

6. Tools marquee
   - Replaced the `Selected work / index` lab strip with a right-to-left tools marquee.
   - Tools: Cisco Packet Tracer, Wireshark, Cisco IOS, Linux, Windows Server, Git, GitHub, MySQL.
   - Local SVGs live in `public/tools/`. Cisco IOS and Windows Server use Lucide line icons.
   - Pauses on hover and focus, fades at the edges, shows a static scrollable row under reduced motion.
   - Label reads `Tools I use`.

7. Copy pass
   - Removed all em dashes from `src/` and `content/`.
   - Removed lab counts from hero, About, Contact, Experience, Labs, CV metadata and summary, and `site.description`.
   - Removed the CCNA and lab-count pills from the experience section.
   - Rewrote the AI-sounding headings and lines:
     - `Proof of work, not just a certificate.` became `Selected labs.`
     - `Real work, real systems, real constraints.` became `Experience.`
     - `A lab is a small engineering deliverable.` became `How I document a lab.`
     - `What is on the bench right now.` became `Current focus.`
     - `The site is the tour. GitHub is the evidence.` became `Every lab maps to a GitHub folder.`
     - Footer ending `All packets accounted for.` removed.
   - Kept the contact page message template by request.

8. Experience path
   - Home and About now render a shared `timeline` from `src/lib/profile.ts`.
   - Order: Full-Stack Developer - Capstone, Full-Stack Developer - IT Intern, BSIT graduation, Independent Network Study.
   - Internship title is `Full-Stack Developer · IT Intern`, not Systems Analyst.
   - Education sits between the internship and current study on Home and About.
   - The CV keeps education in its own section after the work and network entries.

9. Assets
   - `public/resume/gabriel-reyes-resume.pdf` was originally regenerated from `/cv`. That approach was retired in revision 3 because it captured the intro overlay.
   - `public/og.png` regenerated at 1200x630 with the one-line name, current positioning, `LINK ACTIVE / GR 2026`, and no lab count.
   - Hero and JSON-LD now use `public/images/gabriel-reyes-graduation.jpg` (`object-position: 50% 12%`, no zoom, original color with no filter). The OG card was rerendered with the same portrait. Verified at desktop and 390px widths.

10. Verification
    - `npm run lint` passes.
    - `npm run typecheck` passes.
    - `npm run build` passes. All routes generate.
    - No em dashes remain in `src/` or `content/`.
    - No lab-count or banned-copy matches remain in `src/` or `content/`.
    - No horizontal overflow at 1440px or 390px.
    - Mobile menu opens, closes on Escape, and releases body scroll.
    - Reduced-motion users skip the intro and see the name immediately.
    - No hydration console errors after the `suppressHydrationWarning` fix.
    - Desktop screenshots reviewed for Home, About, Labs, Contact, CV, and the PDF.
    - Mobile layout checked for overflow at 390px. Final visual pass of the mobile meta row and the graduation portrait is done.

11. Motion polish
    - The intro exit now sets `data-intro="done"` instead of removing the attribute. The hero stays settled while the panels split, with no second entrance.
    - The 3-second failsafe only clears `data-intro="play"`, so it cannot restart the hero after a normal intro.
    - The hero name uses a plain opacity and rise fade. The clip wipe was removed.
    - `Reveal` tracks every wrapper with one passive scroll and resize listener. Content is visible by default, wrappers visible on load stay settled, below-the-fold wrappers arm after mount, and a wrapper re-arms once it has fully left the viewport so the fade and rise replays on the next entry in either scroll direction.
    - Independent Network Study is now `Oct 2026 - present`. The CV PDF was regenerated and verified as one A4 page.
    - Scroll reveal verified on Home, About, Labs, Contact, and a lab detail page at 1440px and 390px. Each wrapper animates again after scrolling down, up, and down again. No horizontal overflow and no console errors.

## Revision 6 status

### Done

1. Live resume swapped to the Google Docs export
   - Source file: `/home/yel/Downloads/main-resume.pdf` (one page, A4, 104,798 bytes, SHA-256 `19d953e145e04c42a86909577a4f3e68e792b74a3d382caf789272bd63b1028b`).
   - Copied over `public/resume/gabriel-reyes-resume.pdf`. Every Download CV button uses `site.resumeUrl`, so header, hero, About, Contact, footer, CV page and target CV all serve the new file.
   - Current resume content: title `Entry-Level Networking & IT Operations`, Legazpi City (willing to relocate), Dean's Lister, LAN cabling and connectivity testing, CCNA 200-301 in progress (target Q1 2027), open to 24/7 shifting, graveyard and night schedules, VLAN/VTP/STP/SSH labs, Barangay E-Serve capstone.
   - The PDFKit generator (`scripts/generate-resume.mjs`, `content/resume/ats.json`, `npm run resume`) is now legacy. Do not run `npm run resume` unless intentionally reverting to the old generated resume; it overwrites the live PDF.
   - Site copy and `/cv` visual page were not rewritten; only the downloadable PDF was swapped.
   - Verified locally and live after deploy: `/resume/gabriel-reyes-resume.pdf` returns 200 with a matching SHA-256, one A4 page, extracted text contains Legazpi City and the new headline, and every Download CV link resolves to it.

## Revision 5 status

### Done

1. Location corrected to Legazpi City
   - Changed every occurrence of the old city name to `Legazpi City` across the site, metadata keywords, homepage JSON-LD address, About, CV, target CV, footer, ATS resume source and regenerated PDF, README, CONTEXT, and docs.
   - Job-target copy that says `Metro Manila` was left unchanged.
   - `npm run resume` regenerated the one-page ATS PDF: content ends at 792.6pt, 5,778 bytes.
   - `npm run lint`, `npm run typecheck`, and `npm run build` pass. Playwright route sweep passes with no console errors. Rendered routes and built output contain `Legazpi City` and no leftover old-city text.
2. Deployment
   - Revision 4 (`4e7069c`) and revision 5 (`4ff8c64`) were pushed to `origin/main`. Vercel auto-deploys `main`.
   - Live verified after deploy: home, `/labs`, the four new lab pages, `/about`, `/contact`, `/cv` and `/cv/target` all return 200 and contain `Legazpi City` with no leftover old-city text. Live PDF is one page and reads `Legazpi City, Philippines`. New lab `.pkt`, `configs.txt` and `topology.png` assets return 200.

## Revision 4 status

### Done

1. Four new labs added in dependency order
   - `vtp-server-client-transparent` (order 4, Intermediate, Dec 15, 2026)
   - `vlan-troubleshooting` (order 5, Intermediate, Dec 16, 2026)
   - `stp-fundamentals` (order 6, Intermediate, Dec 18, 2026)
   - `stp-tuning` (order 7, Advanced, Dec 26, 2026)
   - Full order: 1 `department-vlan-build`, 2 `router-on-a-stick`, 3 `enterprise-multiswitch-trunking`, 4 `vtp-server-client-transparent`, 5 `vlan-troubleshooting`, 6 `stp-fundamentals`, 7 `stp-tuning`, 8 `svi-vty-management`, 9 `ssh-remote-management`.
   - Each new lab has `content/labs/<slug>/` with `README.md`, `lab.json` and `topology.json`, plus `public/labs/<slug>/` with `topology.png`, `configs.txt` and `lab.pkt` copied from `/home/yel/pt/saves/`.
   - The five existing lab READMEs were re-synced from the cleaned archive at `c9fed5e`.

2. Featured labs and metadata
   - Featured: 1 `vlan-troubleshooting`, 2 `router-on-a-stick`, 3 `ssh-remote-management`.
   - `enterprise-multiswitch-trunking` is no longer featured.
   - `lab.json` now requires `dateISO`; `src/app/labs/[slug]/page.tsx` uses it for JSON-LD `datePublished`.
   - Oct 2026 labs: 2026-10-17 (department, router), 2026-10-21 (enterprise), 2026-10-22 (svi), 2026-10-26 (ssh).

3. Interactive topologies and README rendering
   - Custom `topology.json` for VTP (3 nodes, 5 steps), VLAN troubleshooting (6 nodes, 6 steps), STP Fundamentals (7 nodes, 6 steps), STP Tuning (8 nodes, 7 steps).
   - STP Tuning includes temporary SW4, connected only during the BPDU Guard steps; it is dimmed in other steps.
   - Node sublabels were shortened to fit the 178px device card without ellipsis.
   - `src/lib/labs.ts` rewrites README `topology.png`, `configs.txt` and `lab.pkt` links to `/labs/<slug>/...`, and rewrites sibling `../<slug>/` links to `/labs/<slug>`.
   - `src/components/mdx/mdx-components.tsx` renders `.txt`, `.pkt`, `.png` and `.pdf` links as plain anchors with `target="_blank"` so static files bypass client routing.
   - The `.pkt` downloads live under `public/labs/`; the archive does not store binary saves.

4. Experience sticky layout
   - `ExperienceSection` now keeps `SectionHeading` inside the left sticky wrapper above the Based in card. Heading and card stay pinned below the 72px header while the timeline scrolls.
   - No scroll locking. Mobile stays stacked and nothing sticks.
   - Sticky column is 370px tall, fits 1366x768 and 1440x900.

5. Copy and content refresh
   - Home: Toolbox Switching tags include STP/PVST+, VTP, PortFast/BPDU Guard, trunk troubleshooting. `next_in_queue` no longer lists STP and adds EtherChannel. Lab method mentions spanning-tree output. Roadmap link now points to the archive README and reads `Browse the lab index`.
   - `/labs`: metadata description includes VTP, STP and trunk troubleshooting. Source card wording changed to archive READMEs/configs/topology with `.pkt` saves hosted on this site. Button now `Browse lab index` to archive README.
   - `/about`: coverage map now 11 rows (VTP, VLAN and trunk troubleshooting, STP/PortFast/BPDU Guard Documented; EtherChannel and OSPF Next; ACLs and port security Queued). Process step 03 checks spanning-tree output. Step 04 explains `.pkt` hosting. Link is `Lab index on GitHub` to archive README.
   - `/contact`: lab blurb points to the VLAN and trunk troubleshooting lab.
   - `src/lib/profile.ts`: Independent Network Study bullets, tags and Networking skill line include VTP, STP, PortFast/BPDU Guard and troubleshooting.
   - Metadata keywords, home JSON-LD `knowsAbout`, `/cv` summary and Lab Topics (all nine labs), `README.md`.
   - All `ROADMAP.md` links removed; the archive has no roadmap file.

6. ATS resume, web CV and target resume
   - `content/resume/ats.json`: summary adds VTP and STP; skills split into Networking, Troubleshooting, Systems, Data and development, Documentation, with STP, PVST+, PortFast, BPDU Guard, SVI and VTY spelled without slash breaks; projects are now Independent Network Study, VLAN and Trunk Troubleshooting, STP Tuning.
   - `scripts/generate-resume.mjs` keywords add VTP, STP and trunk troubleshooting. `npm run resume` reports content ending at 792.6pt against the 807.9pt limit. PDF is one A4 page, about 5.8 KB.
   - `/cv` summary matches the ATS summary and lists all nine labs under Lab Topics.
   - `/cv/target`: summary and target Networking skills updated; roadmap now says sit CCNA v1.1 by its last test day Feb 2, 2027, fall back to v2.0 (adds AI/operations topics and more troubleshooting), and apply for NOC roles in parallel. Page renders all `experienceEntries`, so Independent Network Study appears under `Current Experience and Study`.

7. Verification
   - `npm run lint`, `npm run typecheck` and `npm run build` pass. Build generates 22 static pages and all nine `/labs/<slug>` routes.
   - Static checks: no em dashes in `src`, `content`, `scripts`; no banned copy or lab counts; no `ROADMAP` references; all lab JSON parses.
   - Local production server: all routes, PDF, `.pkt`, `configs.txt`, `topology.png` and `sitemap.xml` return 200.
   - Playwright sweep at 1440x900 and 390x844: no horizontal overflow on Home, Labs, nine lab pages, About, Contact, CV and target. No console or page errors.
   - `/labs` filters: All 9, Switching 6, Routing 1, Management 1, Security 1. Dependency order confirmed.
   - Lab viewer: new labs show the right step counts (5/6/6/7), no node overlap, nodes inside the canvas, README images load, JSON-LD dates correct, `show` output per step rendered.
   - Reviewed screenshots for home featured cards, pinned Experience, labs index, new lab viewers, About, CV, target and mobile home/lab.

### Still open

1. Committed locally first, then pushed to `origin/main` together with revision 5. Vercel auto-deploys `main`.
2. Rotate the GitHub token used for the first push. It was entered manually and should be replaced with a fresh token or an SSH key.
3. Optional: attach a custom domain and set `NEXT_PUBLIC_SITE_URL`.
4. Keep adding labs and update the target page as CCNA and each planned project is completed. Next topics: EtherChannel, OSPF, ACLs and port security.
5. Decision: keep functional filter counts on `/labs` (`9 LABS SHOWN` and per-category counts). These are UI counts, not marketing claims.

## Revision 3 status

### Done

1. ATS resume
   - `content/resume/ats.json` is the source of truth for the downloadable resume.
   - `scripts/generate-resume.mjs` uses PDFKit to generate `public/resume/gabriel-reyes-resume.pdf`.
   - The PDF is one A4 page, single column, black text on white, standard fonts, and no intro overlay.
   - The old headless Chrome print-to-PDF path is retired. It captured the `LINK UP` intro and produced a two-column text layer.
   - `npm run resume` regenerates the PDF. Verify with `pdfinfo` and `pdftotext`.

2. Web CV
   - `/cv` summary now leads with networking, mentions shifting schedules, and matches the ATS resume.
   - The toolbar links to the 2027 target page.
   - LinkedIn, GitHub, lab archive, and portfolio links are clickable.
   - Skills now list Fedora Linux (CLI), matching the main OS.

3. 2027 target resume
   - `/cv/target` is live but `noindex, nofollow`.
   - Clearly marked as a planning draft. It does not claim CCNA or planned projects are complete.
   - Includes target skills, planned projects, current experience, roadmap, and target roles.
   - `src/lib/career.ts` holds the target content so it is easy to update as milestones are completed.

4. Deployment
   - GitHub site repo: `gabdotcom/portfolio-site`, public, default branch `main`.
   - Lab archive: `gabdotcom/networking-labs-portfolio`, public, `main` at `c9fed5e` (cleaned, no em dashes).
   - Vercel production: `https://gabriel-reyes.vercel.app`.
   - Vercel auto-deploys pushes to `main`. No environment variables are required.

5. Verification
   - `npm run lint`, `npm run typecheck`, and `npm run build` pass.
   - PDF download verified on desktop and mobile: valid `%PDF-` file, one page, 5.5 KB text-only.
   - `pdftotext` reads sections in order and contains no intro text.
   - `/cv` and `/cv/target` checked at 1440px and 390px with no horizontal overflow and no console errors.
   - `/cv/target` emits `noindex, nofollow`.

### Still open (superseded by revision 4)

Token rotation and the optional custom domain remain open. The filter count question was decided in revision 4: keep them.

## Homepage order

1. Hero
2. Featured labs
3. Experience timeline
4. Lab method
5. Tools and skills
6. About preview
7. Final contact CTA
8. Footer

## Current experience data

Current order in `src/lib/profile.ts`:

1. Full-Stack Developer - Capstone, Barangay E-Serve, Jun 2025 to Mar 2026
2. Full-Stack Developer - IT Intern, Department of Education Regional Office V, Feb 2026 to May 2026
3. BS Information Technology, Divine Word College of Legazpi, graduated June 2026
4. Independent Network Study, Cisco Packet Tracer public archive, Oct 2026 to present

The `timeline` export inserts education between the internship and independent study for Home and About.

## Lab catalog

| Order | Slug | Title | Category | Difficulty | Featured | Date | dateISO |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `department-vlan-build` | Department VLAN Build | Switching | Beginner | No | Oct 2026 | 2026-10-17 |
| 2 | `router-on-a-stick` | Router-on-a-Stick Inter-VLAN Routing | Routing | Intermediate | 2 | Oct 2026 | 2026-10-17 |
| 3 | `enterprise-multiswitch-trunking` | Enterprise Multi-Switch Trunking | Switching | Intermediate | No | Oct 2026 | 2026-10-21 |
| 4 | `vtp-server-client-transparent` | VTP Server, Client, and Transparent Modes | Switching | Intermediate | No | Dec 2026 | 2026-12-15 |
| 5 | `vlan-troubleshooting` | VLAN and Trunk Troubleshooting | Switching | Intermediate | 1 | Dec 2026 | 2026-12-16 |
| 6 | `stp-fundamentals` | STP Fundamentals | Switching | Intermediate | No | Dec 2026 | 2026-12-18 |
| 7 | `stp-tuning` | STP Tuning | Switching | Advanced | No | Dec 2026 | 2026-12-26 |
| 8 | `svi-vty-management` | In-Band Switch Management | Management | Intermediate | No | Oct 2026 | 2026-10-22 |
| 9 | `ssh-remote-management` | SSH Remote Management | Security | Intermediate | 3 | Oct 2026 | 2026-10-26 |

## Key files

| File | Purpose |
| --- | --- |
| `src/lib/site.ts` | Identity, contact, availability, nav, CV URL |
| `src/lib/profile.ts` | Experience, education, skills, certifications, timeline |
| `src/lib/career.ts` | 2027 target resume, planned projects, roadmap |
| `content/resume/ats.json` | Legacy source for the retired PDFKit generator |
| `scripts/generate-resume.mjs` | Retired PDFKit generator (do not run; overwrites the live resume) |
| `src/components/hero.tsx` | Hero, one-line name, portrait card, contact row, tools marquee |
| `src/components/link-up-intro.tsx` | First-visit opening overlay and exit behavior |
| `src/components/tool-marquee.tsx` | Right-to-left tools strip |
| `src/components/home-sections.tsx` | Featured labs, experience timeline, method, tools, about preview, final CTA |
| `src/components/site-header.tsx` | Brand, nav, CV button, mobile menu |
| `src/components/site-footer.tsx` | Footer navigation and contact links |
| `src/components/reveal.tsx` | Repeatable scroll-reveal wrapper. Content is always visible without JS. |
| `src/app/cv/page.tsx` | Visual CV page with the ATS PDF download |
| `src/app/cv/target/page.tsx` | Noindex 2027 target resume and roadmap |
| `src/app/about/page.tsx` | About page |
| `src/app/contact/page.tsx` | Contact page |
| `src/app/labs/page.tsx` | Lab archive page |
| `src/app/labs/[slug]/page.tsx` | Lab detail page |
| `src/app/globals.css` | Theme, intro, marquee, portrait treatment, CV print styles |
| `src/app/layout.tsx` | Intro script, global metadata, layout |
| `content/labs/*` | Lab metadata, README, topology (nine labs, synced from the cleaned archive) |
| `public/labs/<slug>/` | Topology PNG, configs.txt and lab.pkt download per lab |
| `public/tools/*.svg` | Local tool logos for the marquee |
| `public/resume/gabriel-reyes-resume.pdf` | Live one-page resume PDF (current Google Docs export) |
| `public/og.png` | Generated social card |

## Opening intro behavior

- The inline `beforeInteractive` script sets `document.documentElement.dataset.intro = "play"` when the session key is absent and reduced motion is not requested.
- The same script sets a 3-second timeout that clears `data-intro` only while it is still `play`, as a failsafe.
- `LinkUpIntro` plays for 1050ms, then exits over 560ms and sets `data-intro="done"`.
- While any `data-intro` value is present, `.hero-name` and `.hero-rise` use `animation: none` so the intro reveals a settled hero.
- The intro overlay is decorative and `aria-hidden="true"`.
- On repeat visits, the hidden overlay markup remains in the layout but is `display: none`. It does not replay.

## Copy and design rules

- No em dashes. Use periods, commas, or colons.
- Do not state a lab count anywhere. No "five labs", "5 documented labs", "all five labs", or equivalent. Use "labs", "selected labs", or "the lab archive".
- Do not count devices, VLANs, or other items as a headline metric. Functional filter counts in `LabsExplorer` are the only exception.
- Avoid AI-sounding constructions:
  - "not just a certificate"
  - "proof of work"
  - "real work, real systems, real constraints"
  - "the short version"
  - "built in public"
  - "on the road to CCNA"
  - "with the failures left in"
  - "the full path from design to proof"
  - "the quiet lifting"
  - "the README is the receipt"
  - "show up, learn the network, and document the fix"
  - "if the labs look like the work"
  - "X, Y, and Z" triads used as slogans
- Prefer short, plain, specific sentences. A hiring manager should understand each line on first read.
- Keep one availability mention per page where possible. The header nav should not repeat it.
- Avoid repeating the same fact in the hero copy, portrait overlay, and footer.
- Keep the blue accent. Do not add new accent colors beyond the existing blue, cyan, and emerald.
- Preserve reduced-motion support for any new animation.

## Lab content sync note

The source archive at `/home/yel/Documents/networking-labs-portfolio` is clean on `main` (`c9fed5e`); its READMEs no longer contain em dashes. The nine READMEs under `content/labs/` are copied from that archive. When syncing a lab again, copy the README and topology PNG/configs from the archive, copy the `.pkt` from `/home/yel/pt/saves/`, check `lab.json` and `topology.json`, and re-check the punctuation and copy rules. Relative README links are rewritten at load time by `src/lib/labs.ts`; do not hand-edit them.

## Commands and verification

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm run resume
```

The live resume PDF is the Google Docs export copied to `public/resume/gabriel-reyes-resume.pdf`. To update it, export the new one-page PDF and copy it over that file, then verify with `pdfinfo` and `pdftotext`. The PDFKit pipeline (`content/resume/ats.json` plus `npm run resume`) is retired and must not be run unless intentionally reverting to the older generated resume. The web CV at `/cv` is the visual version. The old headless Chrome print-to-PDF process is retired.

The OG image is generated from a local 1200x630 HTML card. The current card source and assets live in `/tmp/opencode/og-card.html` and `/tmp/opencode/og-assets/`. If that temp folder is cleared, recreate the card from the current design.

## Pending external items

- Rotate the GitHub token used for the first push.
- Optional: attach a custom domain and set `NEXT_PUBLIC_SITE_URL`.
- Continue lab write-ups and complete the projects on `/cv/target`.

## Next move

1. Rotate the GitHub token and store the replacement.
2. Add the next lab or complete the first planned project, then update `/cv/target`.
