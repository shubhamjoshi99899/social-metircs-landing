import { cn } from "@/lib/utils";

export function UiShowcase({
  title,
  eyebrow,
  accent = "emerald",
  items
}: {
  title: string;
  eyebrow: string;
  accent?: "emerald" | "sky" | "violet";
  items: string[];
}) {
  const accentMap = {
    emerald: "from-emerald-300/25 to-emerald-500/5",
    sky: "from-sky-300/25 to-sky-500/5",
    violet: "from-violet-300/25 to-violet-500/5"
  };

  return (
    <div className={cn("rounded-[1.75rem] border border-white/10 bg-gradient-to-br p-6", accentMap[accent])}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
        {eyebrow}
      </p>
      <h3 className="mt-4 text-2xl font-semibold text-white">{title}</h3>
      <div className="mt-6 grid gap-3">
        {items.map((item, index) => (
          <div
            key={item}
            className={cn(
              "rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-sm text-[var(--text-secondary)]",
              index === 0 ? "text-white" : ""
            )}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
