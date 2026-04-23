"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, BarChart3 } from "lucide-react";
import { navigation } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(6,10,20,0.72)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#4ade80,#38bdf8,#8b5cf6)] shadow-[0_12px_30px_rgba(56,189,248,0.2)]">
            <BarChart3 className="h-5 w-5 text-slate-950" />
          </div>
          <div>
            <p className="text-base font-semibold tracking-tight text-white">SocialMetrics</p>
            <p className="text-xs text-[var(--text-tertiary)]">Revenue intelligence for social teams</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition-colors",
                pathname === item.href
                  ? "bg-white/8 text-white"
                  : "text-[var(--text-secondary)] hover:bg-white/6 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button href="/contact" variant="ghost" className="hidden sm:inline-flex">
            Book Demo
          </Button>
          <Button href="/pricing" className="gap-2">
            Start Free
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
