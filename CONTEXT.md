# Gabriel Reyes Portfolio - Project Context

Last updated: 2026-12-10
Repository: `/home/yel/Documents/portfolio-site`
Base commit: `715377f` - Update revision 2 checkpoint
Working tree: revision 2 implemented and the graduation portrait swapped in, not committed yet
Dev server: running at `http://localhost:3000`
Stack: Next.js 16.5.1 (Turbopack, Cache Components), React 19.3.1, Tailwind CSS 4, Motion, React Flow, MDX

## What this is

A personal portfolio for Gabriel Reyes, a BSIT graduate in Makati City targeting entry-level NOC and network operations roles in Metro Manila.

The homepage leads with a portrait, name, positioning, and CV download. The documented Cisco Packet Tracer labs are the proof of work. The site should feel like a working engineer's portfolio, not a generic template.

## Non-negotiables

- Never modify `/home/yel/Documents/networking-labs-portfolio`. It is the clean source archive and must stay untouched on `main`.
- Keep the dark neon/cyber direction, blue accent (`#38bdf8`), motion, interactive topology viewer, and walkthrough player.
- Publish locally for now. GitHub and Vercel are deferred.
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
   - Removed `Makati City, PH`, `Network operations`, and `CCNA track`.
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
   - `public/resume/gabriel-reyes-resume.pdf` regenerated from `/cv`. Verified as one A4 page.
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

### Still open

1. Commit revision 2 after Gabriel's visual approval. All website changes are currently uncommitted.
2. Create the GitHub repository, push, and deploy to Vercel when approved.
3. Confirm whether the functional filter count on `/labs` stays. `LabsExplorer` currently shows `5 LABS SHOWN` and per-category counts. These are UI counts, not marketing claims. Decision so far: keep them.
4. Optional editorial read-through. The broad AI-sounding copy pass is done, but a final human read is still worth doing.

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

## Key files

| File | Purpose |
| --- | --- |
| `src/lib/site.ts` | Identity, contact, availability, nav, CV URL |
| `src/lib/profile.ts` | Experience, education, skills, certifications, timeline |
| `src/components/hero.tsx` | Hero, one-line name, portrait card, contact row, tools marquee |
| `src/components/link-up-intro.tsx` | First-visit opening overlay and exit behavior |
| `src/components/tool-marquee.tsx` | Right-to-left tools strip |
| `src/components/home-sections.tsx` | Featured labs, experience timeline, method, tools, about preview, final CTA |
| `src/components/site-header.tsx` | Brand, nav, CV button, mobile menu |
| `src/components/site-footer.tsx` | Footer navigation and contact links |
| `src/components/reveal.tsx` | Repeatable scroll-reveal wrapper. Content is always visible without JS. |
| `src/app/cv/page.tsx` | Print-ready CV page |
| `src/app/about/page.tsx` | About page |
| `src/app/contact/page.tsx` | Contact page |
| `src/app/labs/page.tsx` | Lab archive page |
| `src/app/labs/[slug]/page.tsx` | Lab detail page |
| `src/app/globals.css` | Theme, intro, marquee, portrait treatment, CV print styles |
| `src/app/layout.tsx` | Intro script, global metadata, layout |
| `content/labs/*` | Lab metadata, README, topology, copied from the source archive |
| `public/tools/*.svg` | Local tool logos for the marquee |
| `public/resume/gabriel-reyes-resume.pdf` | Generated one-page CV |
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

The copies under `content/labs/` were edited to remove em dashes from rendered README and topology copy. The source archive at `/home/yel/Documents/networking-labs-portfolio` was not touched. Any future sync from that archive must reapply the punctuation and copy rules, or the em dashes will return.

## Commands and verification

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

The CV PDF is generated from `/cv` with headless Chrome print-to-PDF. The OG image is generated from a local 1200x630 HTML card. The current card source and assets live in `/tmp/opencode/og-card.html` and `/tmp/opencode/og-assets/`. If that temp folder is cleared, recreate the card from the current design.

## Pending external items

- GitHub repository creation and push.
- Vercel deployment.
- Revision 2 commit after Gabriel's approval.

## Next move

1. Gabriel reviews the site at `http://localhost:3000`.
2. After approval, commit revision 2 as one clean commit.
3. Leave GitHub and Vercel for when deployment is approved.
