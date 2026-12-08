import { cn } from "@/lib/utils";

type StatusPillProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "success" | "accent";
};

export function StatusPill({
  children,
  className,
  tone = "success",
}: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em]",
        tone === "success"
          ? "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-300"
          : "border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-300",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          tone === "success"
            ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
            : "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]",
        )}
      />
      {children}
    </span>
  );
}
