"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";

import { LabCard } from "@/components/lab-card";
import {
  categoryStyles,
  type LabCardData,
  type LabCategory,
} from "@/lib/lab-shared";
import { cn } from "@/lib/utils";

const categories: Array<LabCategory | "All"> = [
  "All",
  "Switching",
  "Routing",
  "Management",
  "Security",
];

export function LabsExplorer({ labs }: { labs: LabCardData[] }) {
  const reduceMotion = useReducedMotion();
  const [category, setCategory] = useState<LabCategory | "All">("All");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => {
    const result: Record<string, number> = { All: labs.length };
    for (const lab of labs) {
      result[lab.meta.category] = (result[lab.meta.category] ?? 0) + 1;
    }
    return result;
  }, [labs]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();

    return labs.filter((lab) => {
      if (category !== "All" && lab.meta.category !== category) return false;
      if (!needle) return true;

      const haystack = [
        lab.meta.title,
        lab.meta.summary,
        lab.meta.category,
        lab.meta.difficulty,
        ...lab.meta.tags,
        ...lab.meta.tools,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(needle);
    });
  }, [labs, category, deferredQuery]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-white/[0.07] py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 hidden items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-600 sm:flex">
            <SlidersHorizontal className="size-3" />
            Filter
          </span>
          {categories.map((item) => {
            const active = category === item;
            const style = item === "All" ? null : categoryStyles[item];

            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.13em] transition-all",
                  active
                    ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                    : "border-white/[0.07] bg-white/[0.02] text-slate-500 hover:border-cyan-400/20 hover:text-slate-300",
                )}
              >
                {style ? (
                  <span
                    className={cn(
                      "size-1 rounded-full",
                      active ? style.dot : "bg-slate-600",
                    )}
                  />
                ) : null}
                {item}{" "}
                <span className="text-[8px] text-slate-600">
                  {counts[item] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-600" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search labs, tags, tools…"
            aria-label="Search labs"
            className="h-9 w-full rounded-sm border border-white/[0.08] bg-[#050b11] pl-9 pr-9 font-mono text-[11px] text-slate-200 placeholder:text-slate-600 focus:border-cyan-400/40 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded-sm text-slate-500 transition-colors hover:text-cyan-300"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
        <span>
          {filtered.length} {filtered.length === 1 ? "lab" : "labs"} shown
        </span>
        <span className="hidden sm:inline">
          Curated from the public archive
        </span>
      </div>

      {filtered.length ? (
        <motion.div
          layout={!reduceMotion}
          className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((lab) => (
              <motion.div
                key={lab.meta.slug}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="h-full"
              >
                <LabCard lab={lab} className="h-full" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-4 flex flex-col items-center justify-center rounded-md border border-dashed border-white/[0.09] bg-[#060d14]/60 px-6 py-16 text-center">
          <span className="grid size-11 place-items-center rounded-sm border border-white/[0.08] bg-white/[0.02] text-slate-500">
            <Search className="size-4" />
          </span>
          <p className="mt-4 font-display text-lg font-semibold text-slate-200">
            No labs match that filter.
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            Try a broader search term, or reset the category filter to see the
            whole archive.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-sm border border-cyan-400/30 bg-cyan-400/[0.06] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-cyan-300 transition-colors hover:bg-cyan-400/10"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
