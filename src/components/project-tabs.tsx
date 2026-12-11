"use client";

import { useState } from "react";
import { DATA } from "@/data/resume";
import { ProjectCard } from "@/components/project-card";
import { cn } from "@/lib/utils";

type ProjectTab = "featured" | "other";

export function ProjectTabs() {
  const [activeTab, setActiveTab] = useState<ProjectTab>("featured");

  const featuredCount = DATA.projects.filter((p) => p.category === "featured").length;
  const otherCount = DATA.projects.filter((p) => p.category === "other").length;
  const visibleProjects = DATA.projects.filter((p) => p.category === activeTab);

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-border/60 bg-muted/40 p-1" role="tablist" aria-label="Project categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "featured"}
          onClick={() => setActiveTab("featured")}
          className={cn(
            "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all",
            activeTab === "featured"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Featured Projects ({featuredCount})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "other"}
          onClick={() => setActiveTab("other")}
          className={cn(
            "relative inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all",
            activeTab === "other"
              ? "bg-background text-foreground border border-emerald-500/40 shadow-[0_0_16px_-2px_rgba(16,185,129,0.5)]"
              : "border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 shadow-[0_0_14px_-3px_rgba(16,185,129,0.45)] hover:bg-emerald-500/15 hover:shadow-[0_0_20px_-1px_rgba(16,185,129,0.65)]"
          )}
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Other Projects ({otherCount})
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {visibleProjects.map((project) => (
          <div key={project.title} className="relative overflow-hidden rounded-xl">
            <ProjectCard
              {...project}
              tags={Array.from(project.technologies)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
