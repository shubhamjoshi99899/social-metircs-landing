"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Bot, CalendarRange, CircleDollarSign, Sparkles } from "lucide-react";

const bars = [72, 96, 58, 82, 118, 94, 128];

export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-3xl"
    >
      <div className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_20%_20%,rgba(74,222,128,0.18),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(56,189,248,0.22),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(139,92,246,0.12),transparent_34%)] blur-3xl" />
      <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.03))] p-4 shadow-[0_24px_80px_rgba(8,15,27,0.48)] backdrop-blur-xl">
        <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rounded-[1.5rem] border border-white/8 bg-[var(--surface-1)] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[var(--text-tertiary)]">Revenue from social</p>
                <p className="mt-2 text-4xl font-semibold text-white">$482,940</p>
              </div>
              <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300">
                +18.4%
              </div>
            </div>
            <div className="mt-8 grid grid-cols-7 items-end gap-2">
              {bars.map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 20 }}
                  animate={{ height }}
                  transition={{ duration: 0.7, delay: index * 0.05 }}
                  className="rounded-t-2xl bg-[linear-gradient(180deg,#8b5cf6_0%,#38bdf8_40%,#4ade80_100%)]"
                />
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["Attributed purchases", "1,428"],
                ["Assisted pipeline", "$1.2M"],
                ["Top content theme", "Product proof"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/8 bg-black/20 p-3">
                  <p className="text-xs text-[var(--text-tertiary)]">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-[1.5rem] border border-white/8 bg-[var(--surface-1)] p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white/8 p-2 text-emerald-300">
                  <CircleDollarSign className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Attribution summary</p>
                  <p className="text-sm text-[var(--text-tertiary)]">Q2 campaign influence</p>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {[
                  ["Instagram Reels", "34% of influenced revenue"],
                  ["LinkedIn launch posts", "$94k pipeline assisted"],
                  ["Creator partnership", "4.1x ROI"]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-black/20 p-3">
                    <p className="text-sm text-white">{label}</p>
                    <p className="mt-1 text-xs text-[var(--text-tertiary)]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-white/8 bg-[var(--surface-1)] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/8 p-2 text-sky-300">
                    <CalendarRange className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium text-white">Campaign command center</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-tertiary)]" />
              </div>
              <div className="mt-4 rounded-2xl border border-dashed border-white/10 p-3">
                <div className="flex items-center justify-between text-sm text-white">
                  <span>Spring launch</span>
                  <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-xs text-emerald-300">
                    On track
                  </span>
                </div>
                <div className="mt-4 space-y-2">
                  {["Approve creator edits", "Schedule paid recap", "Send revenue digest"].map((item) => (
                    <div key={item} className="rounded-xl bg-white/6 px-3 py-2 text-sm text-[var(--text-secondary)]">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-emerald-300/12 bg-[linear-gradient(135deg,rgba(74,222,128,0.16),rgba(56,189,248,0.08))] p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-black/20 p-2 text-white">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">AI ops assistant</p>
                  <p className="text-sm text-emerald-100/70">"Revenue dipped on TikTok because creator promo volume fell 23%."</p>
                </div>
              </div>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white">
                <Sparkles className="h-4 w-4 text-emerald-200" />
                Suggested next step: republish winning format with paid amplification
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
