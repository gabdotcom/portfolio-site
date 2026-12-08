import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-8 shrink-0 place-items-center rounded-sm border border-cyan-400/30 bg-cyan-400/[0.08]",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none">
        <path
          d="M6 7.25h12M6 16.75h12M8.25 7.25v9.5M15.75 7.25v9.5"
          stroke="rgba(34,211,238,0.75)"
          strokeWidth="1.15"
        />
        <circle cx="6" cy="7.25" r="1.8" fill="#22d3ee" />
        <circle cx="18" cy="7.25" r="1.8" fill="#22d3ee" />
        <circle cx="6" cy="16.75" r="1.8" fill="#34d399" />
        <circle cx="18" cy="16.75" r="1.8" fill="#34d399" />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
    </span>
  );
}
