"use client";

import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function StickyCta() {
  const pathname = usePathname();

  if (pathname === "/contact") {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="pointer-events-auto flex w-full max-w-xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[rgba(10,15,26,0.9)] px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">See what social is actually worth.</p>
          <p className="truncate text-xs text-[var(--text-tertiary)]">
            Replace fragmented tools with one AI-native operating platform.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button href="/contact" variant="secondary" size="sm">
            Book Demo
          </Button>
          <Button href="/pricing" size="sm" className="gap-2">
            Start Free
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
