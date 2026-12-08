import { ArrowUpRight, Star } from "lucide-react";
import Link from "next/link";

import { TopologyThumbnail } from "@/components/topology-thumbnail";
import { categoryStyles, type LabCardData } from "@/lib/lab-shared";
import { cn } from "@/lib/utils";

const difficultyStyles = {
  Beginner: "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300",
  Intermediate: "border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-300",
  Advanced: "border-amber-400/25 bg-amber-400/[0.07] text-amber-300",
};

export function LabCard({
  lab,
  index,
  className,
}: {
  lab: LabCardData;
  index?: number;
  className?: string;
}) {
  const category = categoryStyles[lab.meta.category];

  return (
    <Link
      href={`/labs/${lab.meta.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md border border-white/[0.08] bg-[#071019]/80 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-[0_24px_80px_-40px_rgba(34,211,238,0.35)]",
        className,
      )}
      aria-label={`View lab: ${lab.meta.title}`}
    >
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative aspect-[900/500] overflow-hidden border-b border-white/[0.06] bg-[#060d14]">
        <TopologyThumbnail
          topology={lab.topology}
          id={lab.meta.slug}
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#071019_0%,rgba(7,16,25,0.5)_12%,rgba(7,16,25,0.12)_28%,transparent_45%)]" />

        <div className="absolute left-4 top-4 flex items-center gap-2">
          {typeof index === "number" ? (
            <span className="rounded-sm border border-white/10 bg-[#05090e]/80 px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-slate-500 backdrop-blur">
              LAB_{String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          {lab.meta.featured ? (
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-cyan-400/25 bg-cyan-400/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cyan-300 backdrop-blur">
              <Star className="size-2.5 fill-current" />
              Featured
            </span>
          ) : null}
        </div>

        <div className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-full border border-white/10 bg-[#05090e]/80 text-slate-400 backdrop-blur transition-all duration-300 group-hover:border-cyan-400/40 group-hover:text-cyan-300">
          <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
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
          <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.12em] text-slate-600">
            {lab.meta.date}
          </span>
        </div>

        <h3 className="mt-4 text-balance font-display text-xl font-semibold tracking-[-0.02em] text-slate-100 transition-colors group-hover:text-cyan-200">
          {lab.meta.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 text-pretty text-sm leading-relaxed text-slate-400">
          {lab.meta.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {lab.meta.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-white/[0.06] bg-white/[0.02] px-2 py-1 font-mono text-[9px] tracking-[0.06em] text-slate-500"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600">
            Packet Tracer · {lab.meta.tools.length > 1 ? "Multi-device" : "Single device"}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-400/70 transition-colors group-hover:text-cyan-300">
            Open lab
          </span>
        </div>
      </div>
    </Link>
  );
}
