"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function FeatureCard({
  eyebrow,
  title,
  description,
  points
}: {
  eyebrow?: string;
  title: string;
  description: string;
  points?: string[];
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-6"
    >
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
          {eyebrow}
        </p>
      ) : null}
      <h3 className="mt-3 text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{description}</p>
      {points?.length ? (
        <div className="mt-6 space-y-3">
          {points.map((point) => (
            <div key={point} className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
                <Check className="h-4 w-4" />
              </span>
              {point}
            </div>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}

export function MetricStrip({
  items
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/4 p-4 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-2xl border border-white/8 bg-black/20 p-5">
          <p className="text-3xl font-semibold text-white">{item.value}</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export function ComparisonTable({
  rows
}: {
  rows: Record<string, string>[];
}) {
  const columns = ["feature", "socialmetrics", "hootsuite", "sprout", "buffer", "later", "brandwatch"];

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[var(--surface-1)]">
      <div className="grid grid-cols-[2.1fr_repeat(6,1fr)] border-b border-white/8 px-4 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)] sm:px-6">
        {columns.map((column) => (
          <div key={column} className={cn(column === "feature" ? "" : "text-center")}>
            {column === "socialmetrics" ? "SocialMetrics" : column}
          </div>
        ))}
      </div>
      {rows.map((row) => (
        <div
          key={row.feature}
          className="grid grid-cols-[2.1fr_repeat(6,1fr)] items-center border-b border-white/8 px-4 py-4 text-sm text-[var(--text-secondary)] last:border-b-0 sm:px-6"
        >
          {columns.map((column) => (
            <div
              key={column}
              className={cn(
                column === "feature" ? "pr-6 text-white" : "text-center",
                column === "socialmetrics" ? "font-semibold text-emerald-300" : ""
              )}
            >
              {row[column]}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function PricingCard({
  name,
  monthly,
  yearly,
  description,
  features,
  badge,
  cta,
  featured,
  yearlyMode
}: {
  name: string;
  monthly: string;
  yearly: string;
  description: string;
  features: string[];
  badge: string;
  cta: string;
  featured?: boolean;
  yearlyMode: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-[1.75rem] border p-6",
        featured
          ? "border-emerald-300/30 bg-[linear-gradient(180deg,rgba(74,222,128,0.12),rgba(255,255,255,0.05))] shadow-[0_20px_60px_rgba(74,222,128,0.12)]"
          : "border-white/10 bg-white/4"
      )}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-semibold text-white">{name}</h3>
        <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs font-medium text-[var(--text-tertiary)]">
          {badge}
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">{description}</p>
      <div className="mt-6">
        <p className="text-4xl font-semibold text-white">{yearlyMode ? yearly : monthly}</p>
        <p className="mt-1 text-sm text-[var(--text-tertiary)]">
          {name === "Enterprise"
            ? "Annual program"
            : yearlyMode
              ? "per month, billed yearly"
              : "per month"}
        </p>
      </div>
      <Link
        href={name === "Enterprise" ? "/contact" : "/contact"}
        className={cn(
          "mt-6 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5",
          featured ? "bg-[var(--accent)] text-slate-950" : "border border-white/12 bg-white/6 text-white"
        )}
      >
        {cta}
      </Link>
      <div className="mt-6 space-y-3">
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
              <Check className="h-4 w-4" />
            </span>
            {feature}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TestimonialCard({
  quote,
  author,
  role
}: {
  quote: string;
  author: string;
  role: string;
}) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6">
      <p className="text-lg leading-8 text-white">“{quote}”</p>
      <div className="mt-6">
        <p className="font-semibold text-white">{author}</p>
        <p className="text-sm text-[var(--text-tertiary)]">{role}</p>
      </div>
    </div>
  );
}

export function ResourceCard({
  title,
  category,
  excerpt,
  href
}: {
  title: string;
  category: string;
  excerpt: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-[1.75rem] border border-white/10 bg-white/4 p-6 transition-transform duration-200 hover:-translate-y-1"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">{category}</p>
      <h3 className="mt-4 text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{excerpt}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
        Read more
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function CaseStudyCard({
  company,
  summary,
  metrics
}: {
  company: string;
  summary: string;
  metrics: string[];
}) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">{company}</p>
      <p className="mt-4 text-lg leading-8 text-white">{summary}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {metrics.map((metric) => (
          <div key={metric} className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-[var(--text-secondary)]">
            {metric}
          </div>
        ))}
      </div>
      <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
        Explore the workflow
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
