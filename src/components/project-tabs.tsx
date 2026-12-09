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
      <div className="inline-flex rounded-xl border border-border/60 bg-muted/40 p-1" role="tablist" aria-label="Project categories">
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
            "rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all",
            activeTab === "other"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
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
