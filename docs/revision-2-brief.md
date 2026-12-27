# Revision 2 Brief

Status: implemented in the working tree. Pending review and commit.
Requested: 2026-12-09
Implemented: 2026-12-10

## Goal

Make the site feel like a person's portfolio instead of a generated template. Keep the dark cyber look and blue accent, but remove repetition, lab-count bragging, and copy that sounds generic or AI-written. Make the opening animation feel intentional. Put the experience in a clear path order.

## Completion status (2026-12-10)

Done in the working tree:

- [x] Link-up opening animation with session storage, skip controls, reduced-motion skip, and a 3-second failsafe.
- [x] One-line `Gabriel Reyes` name.
- [x] Header and mobile nav availability status removed.
- [x] Hero status pill removed. Hero meta row enlarged, lab count removed, grouped into location/study and contact links.
- [x] Portrait overlay replaced with `LINK ACTIVE` and `GR / 2026`. LinkedIn button enlarged and visible on mobile.
- [x] Tools marquee replaces the selected-work strip. Eight tools, local logos, hover pause, reduced-motion fallback.
- [x] Em dashes removed from `src/` and `content/`.
- [x] Lab counts removed from site copy, metadata, CV summary, and experience pills.
- [x] AI-sounding headings and lines rewritten. Contact message template kept.
- [x] Experience order is capstone, internship, graduation, independent study on Home and About.
- [x] Internship title is `Full-Stack Developer · IT Intern`.
- [x] CV PDF regenerated as one A4 page. OG image regenerated at 1200x630 with the graduation portrait.
- [x] `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- [x] No horizontal overflow at 1440px and 390px. Mobile menu and reduced-motion behavior checked.
- [x] Graduation portrait replaces the temporary headshot. Original color, no filter.
- [x] Independent Network Study period set to `Oct 2026 - present` across Home, About, and the CV PDF.
- [x] Intro handoff keeps the hero settled after the overlay clears. The refresh entrance uses an opacity and rise fade, with no clip wipe.
- [x] Repeatable scroll reveal added for section content, with a visible-by-default fallback, fast-scroll catch-up, reduced-motion support, and a reset each time a wrapper fully leaves the viewport.

Still open:

- [ ] Commit revision 2.
- [ ] GitHub/Vercel deployment, deferred by request.
- [ ] Confirm whether functional `LabsExplorer` filter counts stay.

## 1. Opening animation

Current state: the hero uses `.hero-rise`, which is a short opacity and translate fade.

Direction: replace the plain fade with a designed entrance, not a longer fade.

Recommended implementation:

- A short full-screen "link-up" intro on the first visit in a browser session, about 1.2 to 1.5 seconds.
- Three network nodes draw a line from left to right. A pulse travels across the line and lands on each node. A small mono label reads `LINK UP`.
- The overlay splits into horizontal panels and slides away.
- The overlay splits into horizontal panels and slides away to reveal the hero already settled, with no second entrance.
- On repeat visits, the hero uses a short opacity and rise fade. No clip wipe.
- Store `gr-intro-seen` in `sessionStorage` so it does not replay on every route or refresh.
- Skip the intro for `prefers-reduced-motion: reduce`, and provide a click or key skip.
- Keep it decorative only. Do not block screen readers or delay access to content for more than 1.5 seconds.

Alternative if an overlay feels too heavy:

- No overlay. Keep the entrance inside the hero: the name is revealed by a moving mask, a thin scan line sweeps across the portrait, and the topology line draws behind the text. Less risk, still more interesting than a fade.

Resolved: overlay intro. The hero stays settled after the panels clear. A subtle scroll reveal handles section entrances.

## 2. Hero name

Current: `Gabriel` and `Reyes` are stacked on two lines.

New: one line, `Gabriel Reyes`, with `Gabriel` in white and `Reyes` in the blue accent.

Implementation notes:

- Use a responsive clamp so the name fits at 320px and still feels large on desktop.
- Add `whitespace-nowrap` and tighter tracking.
- Target range: `clamp(2.35rem, 7vw, 5.2rem)`.
- Remove the block-level span around `Reyes`.

## 3. Header and nav redundancy

- Remove `Open to entry-level NOC roles` from the desktop header.
- Remove the same status from the mobile menu.
- Keep the nav items: Labs, Experience, About, Contact.
- Keep the Download CV button in the header.
- Audit repeated calls to action after the copy pass.

## 4. Hero meta and contact row

Current row: `Legazpi City, PH` / `CCNA 200-301 in progress` / `5 documented labs` / email / LinkedIn / GitHub, set at 9px.

New:

- Remove `5 documented labs` and the Network icon.
- Remove the lab count from all hero copy.
- Make the row larger and easier to read: 11px to 12px, larger icons, more vertical space.
- Keep `Legazpi City, PH`, `CCNA 200-301 in progress`, email, LinkedIn, and GitHub.
- Allow the row to wrap cleanly on mobile without shrinking the type back to 9px.
- Reduce repeated availability copy. The hero already says Gabriel is looking for a first NOC role, so the separate status pill can be removed if the copy stays.

## 5. Portrait card

Remove from the photo overlay:

- `Legazpi City, PH`
- `Network operations`
- `CCNA track`

Replace with something designed but not repetitive. Proposed treatment:

- Bottom-left: a small live link indicator with three signal bars and `LINK ACTIVE` in the blue accent.
- Bottom-right: a large `GR` monogram with `2026` underneath.
- Keep the corner brackets and add a very subtle scan line over the portrait.
- Do not repeat location, role, or CCNA on the photo.

LinkedIn button:

- Make it larger and easier to hit.
- Proposed: icon plus `LinkedIn`, 10px to 11px text, 38px to 42px height, stronger border and hover fill.
- Keep it visible on mobile, not hidden behind `sm:`.

## 6. Replace the selected-work strip with a tools marquee

Current strip under the hero: `Selected work · index`, three lab titles with categories, and `All five labs`.

New:

- Replace the lab list with a right-to-left logo marquee of tools.
- Default tool list: Cisco Packet Tracer, Wireshark, Cisco IOS, Git, GitHub, Linux, MySQL, VS Code.
- Add or remove tools if the list is wrong.
- Keep the marquee monochrome blue and slate so it matches the site.
- Duplicate the track for a seamless loop.
- Pause on hover and focus.
- Fade the left and right edges with a gradient mask.
- Respect reduced motion by showing a static row.
- Remove `All five labs`. The hero already has a `View labs` button.
- Rename the section label to `Tools I use`.
- `Hero` no longer needs the `labs` prop after this change.
- Use local SVG logos or a small icon set. Do not depend on a remote CDN at runtime.

## 7. Copy pass

Remove every em dash from site copy and metadata. Normalize date ranges to plain hyphens or the word `to`.

Remove or rewrite AI-sounding copy. Specific current offenders:

| Current | Proposed direction |
| --- | --- |
| `Proof of work, not just a certificate.` | `Selected labs.` or `Labs.` |
| `Real work, real systems, real constraints.` | `Experience.` |
| `A government internship, a full-stack capstone, and a public lab practice — the short version of what I've actually shipped and supported.` | `A capstone, an internship, and independent network study.` |
| `Build it. Break it. Document it.` | `How I work.` |
| `A lab isn't finished when the ping succeeds. It's finished when the failure is understood.` | `Each lab ends with verification output and notes on what failed.` |
| `The stack behind the work.` | `Tools and skills.` |
| `Cisco fundamentals first, with a systems and full-stack background doing the quiet lifting.` | `Networking fundamentals, systems, and full-stack development.` |
| `I like systems that can be explained, tested, and handed over cleanly.` | `I document what I build.` |
| `Looking for someone who will show up, learn the network, and document the fix?` | `Open to entry-level NOC roles in Metro Manila.` |
| `The CV is the short version; the labs are the evidence.` | `Download the CV or review the labs.` |
| `Five labs. One growing network brain.` | `Cisco Packet Tracer labs.` |
| `Each lab starts with a design decision and ends with proof: ... Start anywhere — the archive is ordered by dependency, not by date.` | `Each lab includes the topology, device configs, verification output, and notes on what failed.` |
| Footer: `A networking portfolio built around documented Packet Tracer labs, real systems work, and the road to CCNA — with the configs, the verification output, and the failures left in.` | `A networking portfolio by Gabriel Reyes. Packet Tracer labs, systems work, and CCNA study.` |
| Footer: `All packets accounted for.` | Remove or replace with a plain copyright line. |

Also audit:

- About headings: `the short version`, `What I've actually shipped and supported`, `A lab is a small engineering deliverable`, `What is on the bench right now`.
- Contact headings: `or start with the evidence`, `The labs are the fastest way to see how I work`.
- The contact `message template` block. Remove it if it feels like a gimmick.
- Triads used as slogans, such as `build, break, and document`.
- Phrases like `real`, `proof`, `evidence`, `receipt`, `left in`, `built in public`, and `on the road to CCNA`.
- Repeated `in progress` and repeated availability statements across pages.

Copy should be short, specific, and readable on the first pass. No clever lines that need a second read.

## 8. Experience order

New order on the homepage experience timeline:

1. Full-Stack Developer - Capstone, Barangay E-Serve, Jun 2025 to Mar 2026
2. Full-Stack Developer - IT Intern, Department of Education Regional Office V, Feb 2026 to May 2026
3. BS Information Technology, Divine Word College of Legazpi, graduated June 2026
4. Independent Network Study, Cisco Packet Tracer public archive, Oct 2026 to present

Details:

- Change the internship title from `IT Intern / Systems Analyst` to `Full-Stack Developer - IT Intern`.
- Keep the internship bullets focused on full-stack development, database work, and debugging.
- Put graduation between the internship and the current independent study.
- Rename `Independent Network Lab Practice` to `Independent Network Study` if it reads cleaner.
- Make the timeline line and dots match the new order.
- Apply the same order on the About page and the CV page.
- In the CV, keep education in its own section but order the work entries capstone first, internship second, and network projects last.

Remove from the experience section:

- `CCNA 200-301 in progress` status pill.
- `5 documented labs` status pill.

## 9. Remove lab counts site-wide

No page should state a lab count. This includes:

- Hero paragraph and meta row.
- `All five labs` link.
- Experience summary and sidebar chips.
- Featured labs copy.
- Labs page heading, description, and stats.
- About metadata and coverage copy.
- Contact copy.
- CV metadata and professional summary.
- `site.description` and social metadata.
- Any JSON-LD description.

Replace count-based stats on the labs page with domain labels such as Switching, Routing, Management, and Security, or remove the stats block.

## 10. Consistency pass

After the changes:

- Update CV metadata and summary to match the new role title and copy rules.
- Regenerate the CV PDF from `/cv`.
- Regenerate `public/og.png` if the hero name or positioning changes materially.
- Update sitemap dates if needed.
- Check all metadata titles and descriptions for em dashes and lab counts.

## Proposed implementation order

1. Approve the opening animation direction and tool list.
2. Add the context and brief files to the repo.
3. Build the opening animation and one-line hero name.
4. Rebuild the portrait overlay and LinkedIn button.
5. Replace the selected-work strip with the tools marquee.
6. Reorder experience data and update the homepage, About, and CV.
7. Run the full copy audit and remove em dashes and lab counts.
8. Run lint, typecheck, build, and route checks.
9. Regenerate the CV PDF and OG image.
10. Review desktop and mobile screenshots.
11. Commit as one revision.

## Acceptance checks

- Name renders on one line at 320px, 390px, 768px, and 1440px.
- No em dash characters remain in site copy or metadata.
- No lab count appears anywhere on the site or in metadata.
- Header nav has no availability status.
- Hero meta row has no lab count and is visibly larger than before.
- Portrait overlay has no location, role, or CCNA text.
- LinkedIn button on the portrait is larger and visible on mobile.
- Tools marquee loops smoothly, pauses on hover, and is static under reduced motion.
- Experience order is capstone, internship, graduation, independent study.
- Internship title is Full-Stack Developer - IT Intern.
- Experience page has no CCNA or lab-count pills.
- CV PDF remains one A4 page and matches the new order and copy.
- `npm run lint`, `npm run typecheck`, and `npm run build` pass.
- All routes and the CV PDF return 200.

## Resolved decisions

1. Opening animation: full-screen link-up intro overlay. Implemented.
2. Tool list: networking-focused eight. Cisco Packet Tracer, Wireshark, Cisco IOS, Linux, Windows Server, Git, GitHub, MySQL. Implemented.
3. Portrait overlay: `LINK ACTIVE` plus `GR / 2026`. Implemented.
4. Contact page message template: keep it. Kept.
5. Hero status pill: remove it. Removed.
6. Experience order: capstone, internship, graduation, independent study. Implemented.
7. Internship title: `Full-Stack Developer · IT Intern`. Implemented.
8. Functional filter counts on `/labs`: keep for now, pending confirmation.
9. Portrait: graduation photo, original color with no filter. Implemented.
10. Scroll motion: subtle fade and rise with a shared observer plus scroll fallback. Content is visible without JS. Implemented.
