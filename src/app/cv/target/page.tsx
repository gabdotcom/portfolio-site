import type { Metadata } from "next";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import {
  roadmap,
  targetCertifications,
  targetProjects,
  targetRoles,
  targetSkills,
  targetSummary,
} from "@/lib/career";
import { education, experienceEntries } from "@/lib/profile";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "2027 Target Resume",
  description:
    "Planning draft for Gabriel Reyes: CCNA certification and network projects planned for early 2027. Not a current resume.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/cv/target",
  },
};

export default function TargetCvPage() {
  const workEntries = experienceEntries.filter(
    (entry) => entry.kind !== "practice",
  );

  return (
    <div className="cv-shell px-4 py-10 sm:px-6 sm:py-14">
      <div className="cv-toolbar mx-auto mb-6 flex max-w-[210mm] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300/80">
            Planning draft
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Target resume for early 2027. Not a current resume.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink
            href="/cv"
            variant="secondary"
            size="sm"
            icon={<ArrowLeft className="size-3.5" />}
          >
            Back to CV
          </ButtonLink>
          <ButtonLink
            href={site.resumeUrl}
            download
            size="sm"
            icon={<Download className="size-3.5" />}
          >
            Current ATS PDF
          </ButtonLink>
        </div>
      </div>

      <article className="cv-paper mx-auto px-7 py-9 sm:px-[14mm] sm:py-[12mm]">
        <div className="border border-amber-400/70 bg-amber-50 px-4 py-3 text-[11px] leading-[1.55] text-amber-950">
          <p className="font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-amber-800">
            Planning draft
          </p>
          <p className="mt-1">
            This page shows the resume I am building toward. CCNA and the
            projects below are planned, not completed. For the current resume,
            use the ATS PDF at the top of this page.
          </p>
        </div>

        <header className="mt-5 border-b-2 border-[#0b1526] pb-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="cv-name">GABRIEL CANO REYES</h1>
              <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0369a1]">
                Target: NOC / Network Operations
              </p>
            </div>
            <div className="flex flex-col items-start gap-1 pt-1 text-[10.5px] text-[#475569] sm:items-end">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3 text-[#0ea5e9]" />
                Makati City, Philippines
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

        <section className="mt-4">
          <h2 className="cv-section-title">Target Summary</h2>
          <p className="mt-2 text-[12px] leading-[1.55] text-[#334155]">
            {targetSummary}
          </p>
        </section>

        <section className="mt-4">
          <h2 className="cv-section-title">Target Certification</h2>
          <div className="mt-2 space-y-1.5">
            {targetCertifications.map((certification) => (
              <div
                key={certification.name}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
              >
                <p className="text-[12px] font-semibold text-[#0f172a]">
                  {certification.name} · {certification.issuer}
                </p>
                <span className="border border-amber-300 bg-amber-50 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-amber-800">
                  {certification.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="cv-section-title">Target Technical Skills</h2>
          <div className="mt-2 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {targetSkills.map((skill) => (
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
          <h2 className="cv-section-title">Planned Projects</h2>
          <div className="mt-2.5 space-y-4">
            {targetProjects.map((project) => (
              <div key={project.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="cv-entry-title">{project.title}</h3>
                  <span className="border border-amber-300 bg-amber-50 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-amber-800">
                    Planned
                  </span>
                </div>
                <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#64748b]">
                  {project.period}
                </p>
                <ul className="mt-1.5 space-y-1">
                  {project.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="cv-bullet text-[11.5px] leading-[1.45] text-[#334155]"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="cv-section-title">Current Experience</h2>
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
                      className="cv-bullet text-[11.5px] leading-[1.45] text-[#334155]"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="cv-section-title">Education</h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <h3 className="cv-entry-title">{education.degree}</h3>
            <span className="cv-entry-meta">{education.period}</span>
          </div>
          <p className="mt-0.5 text-[10.5px] font-medium text-[#0369a1]">
            {education.school} · {education.location}
          </p>
        </section>

        <section className="mt-4">
          <h2 className="cv-section-title">Roadmap</h2>
          <div className="mt-2.5 space-y-3">
            {roadmap.map((phase) => (
              <div key={phase.period}>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[#0f172a]">
                  {phase.period}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-[1.45] text-[#334155]">
                  {phase.focus}
                </p>
                <p className="mt-0.5 text-[10.5px] leading-[1.45] text-[#64748b]">
                  Evidence: {phase.evidence}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <h2 className="cv-section-title">Target Roles</h2>
          <p className="mt-2 text-[11.5px] leading-[1.45] text-[#334155]">
            {targetRoles.join(" · ")}
          </p>
        </section>

        <footer className="mt-5 border-t border-[#dbe4ef] pt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-[#94a3b8]">
          Planning draft · Not for applications · Current resume at /cv
        </footer>
      </article>

      <p className="mx-auto mt-6 max-w-[210mm] text-center text-xs text-slate-500">
        This page is a working plan. It is excluded from search engines and is
        not used for applications.{" "}
        <Link
          href="/cv"
          className="text-sky-300 transition-colors hover:text-sky-200"
        >
          Go to the current CV
        </Link>
        .
      </p>
    </div>
  );
}
