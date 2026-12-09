# Gabriel Reyes Portfolio - Project Context

Last updated: 2026-12-09
Repository: `/home/yel/Documents/portfolio-site`
Current commit: `942cb45` - Rebuild portfolio as a CV-led NOC portfolio
Dev server: `http://localhost:3000`
Stack: Next.js 16.5.1 (Turbopack, Cache Components), React 19.3.1, Tailwind CSS 4, Motion, React Flow, MDX

## What this is

A personal portfolio for Gabriel Reyes, a BSIT graduate in Makati City targeting entry-level NOC and network operations roles in Metro Manila.

The homepage leads with a portrait, name, positioning, and CV download. The documented Cisco Packet Tracer labs are the proof of work. The site should feel like a working engineer's portfolio, not a generic template.

## Non-negotiables

- Never modify `/home/yel/Documents/networking-labs-portfolio`. It is the clean source archive and must stay untouched on `main`.
- Keep the dark neon/cyber direction, blue accent (`#38bdf8`), motion, interactive topology viewer, and walkthrough player.
- Publish locally for now. GitHub and Vercel are deferred.
- `public/images/gabriel-reyes.jpg` is a temporary portrait until a final headshot exists. Replacing the file should not require layout changes.
- Never host the original `resume.pdf`. It is truncated, helpdesk-focused, and has bad metadata.
- Target NOC and network operations. Do not position for helpdesk.
- Keep changes consistent with the existing structure, naming, and visual language.

## Identity and contact

| Field | Value |
| --- | --- |
| Site name | Gabriel Reyes |
| Legal name | Gabriel Cano Reyes |
| Email | gabreyes.tech@gmail.com |
| Phone | +63 962 530 1194 |
| Location | Makati City, Philippines |
| LinkedIn | https://www.linkedin.com/in/gabriel-reyes-a7643a41a/ |
| GitHub | https://github.com/gabdotcom |
| Lab archive | https://github.com/gabdotcom/networking-labs-portfolio |
| CV PDF | `/resume/gabriel-reyes-resume.pdf` |
| CV page | `/cv` |
| Availability | Open to entry-level NOC and network operations roles |
| Certification | CCNA 200-301 in progress, target early 2027 |
| Education | BS Information Technology, Divine Word College of Legazpi, graduated June 2026 |

## Routes

- `/` - homepage
- `/labs` - lab archive
- `/labs/[slug]` - lab detail with topology viewer and walkthrough player
- `/about` - background, experience, process, current focus
- `/contact` - contact channels
- `/cv` - print-ready CV page
- `/resume/gabriel-reyes-resume.pdf` - one-page A4 CV
- `/og.png` - 1200x630 social card
- `/sitemap.xml`, `/robots.txt`

## Homepage order

1. Hero
2. Featured labs
3. Experience timeline
4. Lab method
5. Toolbox
6. About preview
7. Final contact CTA
8. Footer

## Current experience data

Current order in `src/lib/profile.ts`:

1. IT Intern / Systems Analyst, Department of Education Regional Office V, Feb 2026 to May 2026
2. Full-Stack Developer - Capstone, Barangay E-Serve, Jun 2025 to Mar 2026
3. Independent Network Lab Practice, Cisco Packet Tracer public archive, 2025 to present
4. Education: BS Information Technology, Divine Word College of Legazpi, graduated June 2026

The next revision will reorder these into a path: capstone, internship, graduation, current independent study. The internship title will become Full-Stack Developer - IT Intern, not Systems Analyst.

## Key files

| File | Purpose |
| --- | --- |
| `src/lib/site.ts` | Identity, contact, availability, nav, CV URL |
| `src/lib/profile.ts` | Experience, education, skills, certifications |
| `src/components/hero.tsx` | Hero, portrait card, current selected-work strip |
| `src/components/home-sections.tsx` | Featured labs, experience, method, toolbox, about preview, final CTA |
| `src/components/site-header.tsx` | Brand, nav, CV button, mobile menu |
| `src/components/site-footer.tsx` | Footer navigation and contact links |
| `src/components/reveal.tsx` | Visibility wrapper. Content is always visible. |
| `src/app/cv/page.tsx` | Print-ready CV page |
| `src/app/about/page.tsx` | About page |
| `src/app/contact/page.tsx` | Contact page |
| `src/app/labs/page.tsx` | Lab archive page |
| `src/app/labs/[slug]/page.tsx` | Lab detail page |
| `src/app/globals.css` | Theme, portrait treatment, motion, CV print styles |
| `content/labs/*` | Lab metadata, README, topology, copied from the source archive |
| `public/resume/gabriel-reyes-resume.pdf` | Generated one-page CV |
| `public/og.png` | Generated social card |

## Commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

The CV PDF was generated from `/cv` with headless Chrome print-to-PDF. The OG image was generated from a local HTML card in `/tmp/opencode/og-card.html`. If those source files are needed again, recreate them from the current design.

## Current verified state

- `npm run build` passes with the static `/cv` route.
- `npm run lint` passes.
- `npm run typecheck` passes.
- `/`, `/about`, `/contact`, `/cv`, `/labs`, lab details, the CV PDF, the OG image, sitemap, and robots all return 200.
- The CV PDF is one A4 page with the header included.
- The OG image is 1200x630.
- The mobile menu closes on navigation, Escape, and link click, and releases body scroll.
- No content is hidden behind scroll-triggered opacity.

## Copy and design rules for revision 2

These rules apply to all new or edited site copy, metadata, and CV content.

- No em dashes. Use periods, commas, or colons.
- Do not state a lab count anywhere. No "five labs", "5 documented labs", "all five labs", or equivalent. Use "labs", "selected labs", or "the lab archive".
- Do not count devices, VLANs, or other items as a headline metric.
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
- Avoid repeating the same fact in the hero pill, hero copy, photo overlay, and footer.
- Keep the blue accent. Do not add new accent colors beyond the existing blue, cyan, and emerald.
- Preserve reduced-motion support for any new animation.

## Pending external items

- Final professional headshot.
- GitHub repository creation and push.
- Vercel deployment.
- Optional copy edit on availability timing.

## Next revision

See `docs/revision-2-brief.md` for the full pending change list and acceptance criteria.
