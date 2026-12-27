import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Download,
  FileCode2,
  FileText,
  Network,
  Terminal,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/button-link";
import { GithubIcon } from "@/components/icons";
import { MdxContent } from "@/components/mdx/mdx-content";
import { Reveal } from "@/components/reveal";
import { TopologyViewer } from "@/components/topology/topology-viewer";
import { categoryStyles } from "@/lib/lab-shared";
import { getAllLabs, getAdjacentLabs, getLab } from "@/lib/labs";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type LabPageProps = {
  params: Promise<{ slug: string }>;
};

const difficultyStyles = {
  Beginner: "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300",
  Intermediate: "border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-300",
  Advanced: "border-amber-400/25 bg-amber-400/[0.07] text-amber-300",
};

export function generateStaticParams() {
  return getAllLabs().map((lab) => ({ slug: lab.meta.slug }));
}

// Lab content is URL-specific and statically generated per slug. Opting out of
// instant-shell validation lets the route render as a blocking static page.
export const instant = false;

export async function generateMetadata({
  params,
}: LabPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lab = getLab(slug);

  if (!lab) {
    return {};
  }

  return {
    title: lab.meta.title,
    description: lab.meta.summary,
    alternates: {
      canonical: `/labs/${lab.meta.slug}`,
    },
    openGraph: {
      type: "article",
      title: lab.meta.title,
      description: lab.meta.summary,
      url: `/labs/${lab.meta.slug}`,
      tags: lab.meta.tags,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: `${lab.meta.title} | ${site.name} / Network Portfolio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: lab.meta.title,
      description: lab.meta.summary,
      images: ["/og.png"],
    },
  };
}

export default async function LabPage({ params }: LabPageProps) {
  const { slug } = await params;
  const lab = getLab(slug);

  if (!lab) {
    notFound();
  }

  const category = categoryStyles[lab.meta.category];
  const { previous, next } = getAdjacentLabs(lab.meta.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: lab.meta.title,
    description: lab.meta.summary,
    datePublished: lab.meta.dateISO,
    author: {
      "@type": "Person",
      name: site.name,
      url: site.url,
    },
    url: `${site.url}/labs/${lab.meta.slug}`,
    keywords: lab.meta.tags.join(", "),
    proficiencyLevel: lab.meta.difficulty,
    about: lab.meta.category,
  };

  const facts = [
    {
      label: "Category",
      value: lab.meta.category,
    },
    {
      label: "Difficulty",
      value: lab.meta.difficulty,
    },
    {
      label: "Devices",
      value: String(lab.topology.nodes.length),
    },
    {
      label: "Links",
      value: String(lab.topology.links.length),
    },
    {
      label: "Walkthrough",
      value: `${lab.topology.steps.length} steps`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute -left-24 top-0 size-[380px] rounded-full bg-cyan-400/[0.045] blur-3xl" />
        <div className="mx-auto w-full max-w-[1240px] px-5 pb-10 pt-8 sm:px-8 sm:pb-12">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600">
            <Link href="/" className="transition-colors hover:text-slate-300">
              Home
            </Link>
            <span className="text-slate-700">/</span>
            <Link href="/labs" className="transition-colors hover:text-slate-300">
              Labs
            </Link>
            <span className="text-slate-700">/</span>
            <span className="max-w-[260px] truncate text-slate-400">
              {lab.meta.title}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em]",
                category.border,
                category.bg,
                category.text,
              )}
            >
              <span className={cn("size-1 rounded-full", category.dot)} />
              {lab.meta.category}
            </span>
            <span
              className={cn(
                "rounded-sm border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em]",
                difficultyStyles[lab.meta.difficulty],
              )}
            >
              {lab.meta.difficulty}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
              <Calendar className="size-3" />
              {lab.meta.date}
            </span>
            {lab.meta.featured ? (
              <span className="rounded-sm border border-cyan-400/25 bg-cyan-400/[0.07] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cyan-300">
                Featured
              </span>
            ) : null}
          </div>

          <Reveal>
            <h1 className="mt-4 max-w-4xl text-balance font-display text-4xl font-semibold tracking-[-0.04em] text-slate-100 sm:text-5xl lg:text-[3.4rem]">
              {lab.meta.title}
            </h1>
            <p className="mt-4 max-w-3xl text-pretty text-sm leading-relaxed text-slate-400 sm:text-base">
              {lab.meta.summary}
            </p>
          </Reveal>

          <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink
              href={lab.pktUrl}
              download
              icon={<Download className="size-3.5" />}
            >
              Download .pkt
            </ButtonLink>
            <ButtonLink
              href={lab.configUrl}
              external
              variant="secondary"
              icon={<FileCode2 className="size-3.5" />}
            >
              View configs
            </ButtonLink>
            <ButtonLink
              href={lab.githubUrl}
              external
              variant="ghost"
              icon={<GithubIcon className="size-3.5" />}
            >
              Source on GitHub
            </ButtonLink>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-slate-600">
            {lab.meta.tools.map((tool) => (
              <span key={tool} className="flex items-center gap-1.5">
                <span className="size-1 rounded-full bg-cyan-400/60" />
                {tool}
              </span>
            ))}
            <span className="flex items-center gap-1.5 sm:ml-auto">
              <Clock className="size-3" />
              {lab.topology.steps.length}-step guided walkthrough
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1240px] px-5 py-10 sm:px-8 sm:py-12">
        <Reveal>
          <TopologyViewer topology={lab.topology} title={lab.meta.title} />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article className="min-w-0">
            <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300/80">
              <span className="h-px w-6 bg-cyan-400/40" />
              The write-up
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-slate-100 sm:text-3xl">
              Build notes &amp; verification
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
              The original lab README, rendered here with the topology,
              configuration snippets, and test results intact.
            </p>

            <div className="mt-8">
              <MdxContent source={lab.content} />
            </div>
          </article>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-md border border-white/[0.07] bg-[#060d14]/80 p-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                Lab facts
              </p>
              <dl className="mt-4 space-y-3">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 border-b border-white/[0.05] pb-2.5 last:border-0 last:pb-0"
                  >
                    <dt className="font-mono text-[8px] uppercase tracking-[0.14em] text-slate-600">
                      {fact.label}
                    </dt>
                    <dd className="font-mono text-[10px] text-slate-300">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.05] pt-4">
                {lab.meta.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-white/[0.06] bg-white/[0.02] px-2 py-1 font-mono text-[8px] tracking-[0.06em] text-slate-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-md border border-white/[0.07] bg-[#060d14]/80 p-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                Take it with you
              </p>
              <div className="mt-4 space-y-2">
                <a
                  href={lab.pktUrl}
                  download
                  className="group flex items-center gap-2.5 rounded-sm border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-cyan-400/25 hover:bg-cyan-400/[0.04]"
                >
                  <Download className="size-3.5 text-cyan-400/70" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-slate-300">
                    Packet Tracer file
                  </span>
                  <ArrowUpRight className="ml-auto size-3 text-slate-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={lab.configUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2.5 rounded-sm border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-cyan-400/25 hover:bg-cyan-400/[0.04]"
                >
                  <FileCode2 className="size-3.5 text-emerald-400/70" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-slate-300">
                    Configuration file
                  </span>
                  <ArrowUpRight className="ml-auto size-3 text-slate-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href={lab.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2.5 rounded-sm border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-cyan-400/25 hover:bg-cyan-400/[0.04]"
                >
                  <FileText className="size-3.5 text-sky-400/70" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-slate-300">
                    Original README
                  </span>
                  <ArrowUpRight className="ml-auto size-3 text-slate-600 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
              <p className="mt-4 text-[11px] leading-relaxed text-slate-600">
                The .pkt file is the exact Packet Tracer save. The configs are
                the running-config excerpts used in the write-up.
              </p>
            </div>

            <div className="rounded-md border border-cyan-400/15 bg-cyan-400/[0.03] p-5">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-300/80">
                <Terminal className="size-3" />
                Reading tip
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-400">
                Use the walkthrough above before reading the config. The path
                trace tells you what to look for in the output below.
              </p>
            </div>
          </aside>
        </div>

        <nav
          className="mt-16 grid gap-3 border-t border-white/[0.07] pt-8 sm:grid-cols-2"
          aria-label="Lab navigation"
        >
          {previous ? (
            <Link
              href={`/labs/${previous.meta.slug}`}
              className="group rounded-md border border-white/[0.07] bg-[#060d14]/60 p-5 transition-colors hover:border-cyan-400/25 hover:bg-[#071019]"
            >
              <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                <ArrowLeft className="size-3" />
                Previous lab
              </span>
              <span className="mt-2 block font-display text-lg font-semibold tracking-[-0.02em] text-slate-200 transition-colors group-hover:text-cyan-200">
                {previous.meta.title}
              </span>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.12em] text-slate-600">
                {previous.meta.category} · {previous.meta.difficulty}
              </span>
            </Link>
          ) : (
            <Link
              href="/labs"
              className="group flex flex-col justify-center rounded-md border border-white/[0.07] bg-[#060d14]/60 p-5 transition-colors hover:border-cyan-400/25 hover:bg-[#071019]"
            >
              <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                <ArrowLeft className="size-3" />
                Back to the archive
              </span>
              <span className="mt-2 block font-display text-lg font-semibold tracking-[-0.02em] text-slate-200 transition-colors group-hover:text-cyan-200">
                All labs
              </span>
            </Link>
          )}

          {next ? (
            <Link
              href={`/labs/${next.meta.slug}`}
              className="group rounded-md border border-white/[0.07] bg-[#060d14]/60 p-5 text-right transition-colors hover:border-cyan-400/25 hover:bg-[#071019]"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                Next lab
                <ArrowRight className="size-3" />
              </span>
              <span className="mt-2 block font-display text-lg font-semibold tracking-[-0.02em] text-slate-200 transition-colors group-hover:text-cyan-200">
                {next.meta.title}
              </span>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.12em] text-slate-600">
                {next.meta.category} · {next.meta.difficulty}
              </span>
            </Link>
          ) : (
            <Link
              href={site.labRepo}
              target="_blank"
              rel="noreferrer"
              className="group rounded-md border border-white/[0.07] bg-[#060d14]/60 p-5 text-right transition-colors hover:border-cyan-400/25 hover:bg-[#071019]"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
                Keep exploring
                <ArrowUpRight className="size-3" />
              </span>
              <span className="mt-2 block font-display text-lg font-semibold tracking-[-0.02em] text-slate-200 transition-colors group-hover:text-cyan-200">
                The full archive
              </span>
              <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.12em] text-slate-600">
                <Network className="mr-1 inline size-2.5" />
                GitHub
              </span>
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
