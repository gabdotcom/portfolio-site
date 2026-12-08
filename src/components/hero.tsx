"use client";

import { ArrowRight, ArrowUpRight, CornerDownRight, Terminal } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ButtonLink } from "@/components/button-link";
import { HeroTopology } from "@/components/hero-topology";
import { StatusPill } from "@/components/status-pill";
import { site } from "@/lib/site";

const stats = [
  { value: "05", label: "labs documented" },
  { value: "02", label: "VLANs routed" },
  { value: "08", label: "PCs in the largest lab" },
  { value: "2027", label: "CCNA target" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.65,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/3 rounded-full bg-cyan-400/[0.045] blur-3xl" />
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16 lg:pb-28 lg:pt-20">
        <div className="relative z-10">
          <motion.div {...enter(0)} className="flex flex-wrap items-center gap-2.5">
            <StatusPill>{site.status}</StatusPill>
            <StatusPill tone="accent">{site.study}</StatusPill>
          </motion.div>

          <motion.div {...enter(0.08)} className="mt-8 flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
              {site.roleLine}
            </span>
          </motion.div>

          <motion.h1
            {...enter(0.14)}
            className="mt-4 max-w-2xl text-balance font-display text-[3.25rem] font-semibold leading-[0.95] tracking-[-0.055em] text-slate-100 sm:text-[4.4rem] lg:text-[4.9rem]"
          >
            I break networks
            <br />
            <span className="text-cyan-300">on purpose.</span>
          </motion.h1>

          <motion.p
            {...enter(0.22)}
            className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-slate-400 sm:text-base"
          >
            Then I document how I fixed them. I&apos;m {site.name}, an IT
            graduate moving from web development into network engineering —
            building toward CCNA and cybersecurity, one Packet Tracer lab at a
            time.
          </motion.p>

          <motion.div
            {...enter(0.3)}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink
              href="/labs"
              icon={<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />}
            >
              Explore the labs
            </ButtonLink>
            <ButtonLink
              href="/about"
              variant="secondary"
              icon={<ArrowUpRight className="size-3.5" />}
            >
              Why networking
            </ButtonLink>
          </motion.div>

          <motion.div
            {...enter(0.38)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500"
          >
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              Labs verified end to end
            </span>
            <span className="flex items-center gap-2">
              <Terminal className="size-3 text-cyan-400/70" />
              Cisco Packet Tracer
            </span>
            <span className="flex items-center gap-2">
              <CornerDownRight className="size-3 text-slate-600" />
              Full archive on GitHub
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-0"
        >
          <HeroTopology />

          <div className="animate-float absolute -bottom-8 -left-4 hidden w-[300px] rounded-sm border border-cyan-400/25 bg-[#04090d]/95 p-3.5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur sm:block lg:-left-10">
            <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.07] pb-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">
                verification / pc0
              </span>
              <span className="size-1.5 animate-pulse-dot rounded-full bg-emerald-400" />
            </div>
            <pre className="font-mono text-[10px] leading-[1.7] text-slate-400">
              <span className="text-cyan-300">C:\&gt;</span> ping 192.168.20.30{"\n"}
              <span className="text-emerald-300">
                Reply from 192.168.20.30: bytes=32 time&lt;1ms
              </span>
              {"\n"}
              <span className="text-emerald-300">TTL=127</span>
              <span className="text-slate-600"> · one routed hop</span>
            </pre>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-2 border-y border-white/[0.07] sm:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-1 px-4 py-5 sm:px-6 ${
                index !== 0 ? "sm:border-l sm:border-white/[0.07]" : ""
              } ${index % 2 !== 0 ? "border-l border-white/[0.07] sm:border-l" : ""} ${
                index > 1 ? "border-t border-white/[0.07] sm:border-t-0" : ""
              }`}
            >
              <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-slate-100 sm:text-3xl">
                {stat.value}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
