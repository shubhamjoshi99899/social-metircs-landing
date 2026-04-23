"use client";

import { useMemo, useState } from "react";
import { ResourceCard } from "@/components/marketing/marketing-cards";
import { resourceCategories, resourcePosts } from "@/lib/site";

export function ResourceFilter() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return resourcePosts;
    return resourcePosts.filter((post) => post.category === active);
  }, [active]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3">
        {resourceCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              active === category
                ? "border-white bg-white text-slate-950"
                : "border-white/10 bg-white/4 text-[var(--text-secondary)] hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {filtered.map((post) => (
          <ResourceCard key={post.title} {...post} />
        ))}
      </div>
    </div>
  );
}
