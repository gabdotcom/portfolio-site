import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer mt-24 border-t border-white/[0.06] bg-[#04080c]/60">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <BrandMark />
              <span className="leading-none">
                <span className="block font-mono text-[12px] font-semibold tracking-[0.17em] text-slate-100">
                  GABRIEL REYES
                </span>
                <span className="mt-1 block font-mono text-[7px] uppercase tracking-[0.28em] text-slate-500">
                  Network portfolio
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-500">
              A networking portfolio built around documented Packet Tracer labs,
              real systems work, and the road to CCNA — with the configs, the
              verification output, and the failures left in.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-3 text-sky-400/70" />
                {site.locationShort}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                {site.study}
              </span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-500">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/labs", label: "Labs" },
                { href: "/#experience", label: "Experience" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
                { href: "/cv", label: "CV" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-sky-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-500">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
                >
                  <LinkedinIcon className="size-3.5" />
                  LinkedIn
                  <ArrowUpRight className="size-3 opacity-40" />
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
                >
                  <GithubIcon className="size-3.5" />
                  GitHub
                  <ArrowUpRight className="size-3 opacity-40" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
                >
                  <Mail className="size-3.5" />
                  Email
                </a>
              </li>
              <li>
                <a
                  href={site.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
                >
                  <Download className="size-3.5" />
                  Download CV
                </a>
              </li>
              <li>
                <a
                  href={site.labRepo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-300"
                >
                  Lab archive
                  <ArrowUpRight className="size-3 opacity-40" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {site.fullName}. All packets accounted for.</span>
          <span>Makati City · CCNA track · Packet Tracer</span>
        </div>
      </div>
    </footer>
  );
}
