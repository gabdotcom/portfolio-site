import { ArrowLeft, SearchX, Terminal } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/button-link";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-[1240px] items-center px-5 py-24 sm:px-8 sm:py-32">
      <div className="hud-frame w-full overflow-hidden rounded-md border border-white/[0.08] bg-[#060d14]">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
          <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">
            <Terminal className="size-3 text-rose-400/70" />
            404 / destination_unreachable
          </span>
          <span className="size-1.5 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]" />
        </div>

        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-rose-300">
              <SearchX className="size-3.5" />
              no route to host
            </div>
            <h1 className="mt-4 text-balance font-display text-4xl font-semibold tracking-[-0.04em] text-slate-100 sm:text-5xl">
              Request timed out.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              The path you asked for does not exist — or the next hop was never
              configured. Either way, this is a documented failure, not a
              mystery.
            </p>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <ButtonLink
                href="/"
                icon={<ArrowLeft className="size-3.5" />}
              >
                Back to home
              </ButtonLink>
              <ButtonLink href="/labs" variant="secondary">
                Browse the labs
              </ButtonLink>
            </div>
            <p className="mt-6 font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
              Looking for the raw archive?{" "}
              <Link
                href="https://github.com/gabdotcom/networking-labs-portfolio"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400/70 transition-colors hover:text-cyan-300"
              >
                GitHub
              </Link>
            </p>
          </div>

          <div className="rounded-md border border-white/[0.07] bg-[#03070b] p-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-600">
              verification / route lookup
            </p>
            <pre className="mt-3 whitespace-pre-wrap font-mono text-[10px] leading-[1.9] text-slate-400">
              <span className="text-cyan-300">C:\&gt;</span> ping{" "}
              {`<requested-path>`}
              {"\n"}
              <span className="text-rose-300">
                Destination host unreachable.
              </span>
              {"\n\n"}
              <span className="text-cyan-300">C:\&gt;</span> tracert{" "}
              {`<requested-path>`}
              {"\n"}
              1  gateway 192.168.10.1  &lt;1 ms  &lt;1 ms  &lt;1 ms{"\n"}
              2  <span className="text-slate-600">* * *</span>{" "}
              Request timed out.
              {"\n\n"}
              <span className="text-emerald-300">
                4 packets sent, 0 received.
              </span>
              {"\n"}
              <span className="text-slate-600">
                {"// check the link, then check the story."}
              </span>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
