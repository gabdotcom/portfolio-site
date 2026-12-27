import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { certifications, education, experienceEntries, skillLines } from "@/lib/profile";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Entry-level NOC and network operations CV for Gabriel Cano Reyes. BSIT graduate, Cisco Packet Tracer labs, CCNA 200-301 in progress.",
  alternates: {
    canonical: "/cv",
  },
  openGraph: {
    type: "profile",
    url: "/cv",
    title: `CV · ${site.fullName}`,
    description:
      "Entry-level NOC and network operations CV. BSIT graduate, Packet Tracer labs, CCNA 200-301 in progress.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Gabriel Reyes CV",
      },
    ],
  },
};

export default function CvPage() {
  const workEntries = experienceEntries.filter((entry) => entry.kind !== "practice");
  const labEntry = experienceEntries.find((entry) => entry.kind === "practice");

  return (
    <div className="cv-shell px-4 py-10 sm:px-6 sm:py-14">
      <div className="cv-toolbar mx-auto mb-6 flex max-w-[210mm] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-300/80">
            Curriculum vitae
          </p>
          <p className="mt-1 text-sm text-slate-400">
            One page. ATS-friendly PDF. Updated December 2026.
          </p>
          <Link
            href="/cv/target"
            className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.15em] text-amber-300/80 transition-colors hover:text-amber-200"
          >
            2027 target resume
            <ArrowUpRight className="size-3" />
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink
            href={site.resumeUrl}
            download
            size="sm"
            icon={<Download className="size-3.5" />}
          >
            Download PDF
          </ButtonLink>
          <ButtonLink
            href="/"
            variant="secondary"
            size="sm"
            icon={<ArrowLeft className="size-3.5" />}
          >
            Back to portfolio
          </ButtonLink>
        </div>
      </div>

      <article className="cv-paper mx-auto px-7 py-9 sm:px-[14mm] sm:py-[12mm]">
        <header className="border-b-2 border-[#0b1526] pb-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="cv-name">GABRIEL CANO REYES</h1>
              <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0369a1]">
                Entry-Level NOC / Network Operations
              </p>
            </div>
            <div className="flex flex-col items-start gap-1 pt-1 text-[10.5px] text-[#475569] sm:items-end">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3 text-[#0ea5e9]" />
                Legazpi City, Philippines
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="size-3 text-[#0ea5e9]" />
                {site.phone}
              </span>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-1.5"
              >
                <Mail className="size-3 text-[#0ea5e9]" />
                {site.email}
              </a>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[9.5px] text-[#475569]">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <LinkedinIcon className="size-3 text-[#0ea5e9]" />
              linkedin.com/in/gabriel-reyes-a7643a41a
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <GithubIcon className="size-3 text-[#0ea5e9]" />
              github.com/{site.githubHandle}
            </a>
            <a
              href={site.labRepo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <ExternalLink className="size-3 text-[#0ea5e9]" />
              networking-labs-portfolio
            </a>
            <a
              href={site.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <ExternalLink className="size-3 text-[#0ea5e9]" />
              gabriel-reyes.vercel.app
            </a>
          </div>
        </header>

        <div className="mt-4 grid gap-6 sm:grid-cols-[1.55fr_0.85fr]">
          <div className="min-w-0">
            <section>
              <h2 className="cv-section-title">Professional Summary</h2>
              <p className="mt-2 text-[12.5px] leading-[1.55] text-[#334155]">
                BSIT graduate (June 2026) with hands-on Cisco Packet Tracer
                experience in VLANs, 802.1Q trunking, VTP, STP, inter-VLAN
                routing, SVI and VTY management, and SSH hardening. Maintain a
                public lab archive with topologies, configurations, verification
                output, and documented fixes. CCNA 200-301 in progress (target
                early 2027). Seeking an entry-level NOC or network operations
                role. Open to shifting and night schedules.
              </p>
            </section>

            <section className="mt-4">
              <h2 className="cv-section-title">Experience</h2>

              <div className="mt-2.5 space-y-3">
                {workEntries.map((entry) => (
                  <div key={entry.org}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <h3 className="cv-entry-title">{entry.role}</h3>
                      <span className="cv-entry-meta">{entry.period}</span>
                    </div>
                    <p className="mt-0.5 text-[10.5px] font-medium text-[#0369a1]">
                      {entry.org} · {entry.location}
                    </p>
                    <ul className="mt-1.5 space-y-1">
                      {entry.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="cv-bullet text-[12px] leading-[1.45] text-[#334155]"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {labEntry ? (
              <section className="mt-4">
                <h2 className="cv-section-title">Network Projects</h2>
                <div className="mt-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="cv-entry-title">{labEntry.role}</h3>
                    <span className="cv-entry-meta">{labEntry.period}</span>
                  </div>
                  <p className="mt-0.5 text-[10.5px] font-medium text-[#0369a1]">
                    {labEntry.org}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {labEntry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="cv-bullet text-[12px] leading-[1.45] text-[#334155]"
                      >
                        {bullet}
                      </li>
                    ))}
                    <li className="cv-bullet text-[12px] leading-[1.45] text-[#334155]">
                      Archive: github.com/{site.githubHandle}/networking-labs-portfolio
                    </li>
                  </ul>
                </div>
              </section>
            ) : null}

            <section className="mt-4">
              <h2 className="cv-section-title">Education</h2>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <h3 className="cv-entry-title">{education.degree}</h3>
                <span className="cv-entry-meta">Graduated June 2026</span>
              </div>
              <p className="mt-0.5 text-[10.5px] font-medium text-[#0369a1]">
                {education.school} · {education.location}
              </p>
            </section>
          </div>

          <aside className="min-w-0 border-t border-[#dbe4ef] pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            <section>
              <h2 className="cv-section-title">Technical Skills</h2>
              <div className="mt-2 space-y-2">
                {skillLines.map((skill) => (
                  <div key={skill.label}>
                    <p className="font-mono text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#0f172a]">
                      {skill.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-[1.45] text-[#475569]">
                      {skill.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-4">
              <h2 className="cv-section-title">Certification</h2>
              {certifications.map((certification) => (
                <p
                  key={certification}
                  className="mt-2 text-[11px] leading-[1.45] text-[#334155]"
                >
                  {certification}
                </p>
              ))}
            </section>

            <section className="mt-4">
              <h2 className="cv-section-title">Lab Topics</h2>
              <ul className="mt-2 space-y-1.5">
                {[
                  "VLAN and Trunk Troubleshooting",
                  "STP Tuning",
                  "STP Fundamentals",
                  "VTP Server, Client, and Transparent Modes",
                  "Enterprise Multi-Switch Trunking",
                  "Router-on-a-Stick Inter-VLAN Routing",
                  "SSH Remote Management",
                  "In-Band Switch Management",
                  "Department VLAN Build",
                ].map((lab) => (
                  <li
                    key={lab}
                    className="cv-bullet text-[11px] leading-[1.4] text-[#475569]"
                  >
                    {lab}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-4">
              <h2 className="cv-section-title">Links</h2>
              <div className="mt-2 space-y-1.5 font-mono text-[9px] leading-[1.5] text-[#475569]">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="block break-all transition-colors hover:text-[#0369a1]"
                >
                  linkedin.com/in/gabriel-reyes-a7643a41a
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="block break-all transition-colors hover:text-[#0369a1]"
                >
                  github.com/{site.githubHandle}
                </a>
                <a
                  href={site.labRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="block break-all transition-colors hover:text-[#0369a1]"
                >
                  github.com/{site.githubHandle}/networking-labs-portfolio
                </a>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block break-all transition-colors hover:text-[#0369a1]"
                >
                  gabriel-reyes.vercel.app
                </a>
              </div>
            </section>
          </aside>
        </div>

        <footer className="mt-5 border-t border-[#dbe4ef] pt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-[#94a3b8]">
          Gabriel Cano Reyes · Entry-level NOC / network operations · Legazpi
          City, Philippines
        </footer>
      </article>
    </div>
  );
}
