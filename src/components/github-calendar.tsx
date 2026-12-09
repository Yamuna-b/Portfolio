"use client";

import React from "react";
import GitHubCalendar, { type Activity } from "react-github-calendar";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { BorderBeam } from "@/components/magicui/border-beam";

function selectLastTwoMonths(contributions: Activity[]): Activity[] {
  if (contributions.length === 0) return contributions;

  const latestDateStr = contributions[contributions.length - 1].date;
  const [yearStr, monthStr] = latestDateStr.split("-");
  const latestYear = Number(yearStr);
  const latestMonth = Number(monthStr); // 1-12
  const shownMonths = 2;

  return contributions.filter((activity) => {
    const [yStr, mStr] = activity.date.split("-");
    const year = Number(yStr);
    const month = Number(mStr);
    const monthDiff = (latestYear - year) * 12 + (latestMonth - month);
    return monthDiff >= 0 && monthDiff < shownMonths;
  });
}

function getRecentRangeLabel() {
  const now = new Date();
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const fmt = new Intl.DateTimeFormat("en-US", { month: "short" });
  return `${fmt.format(prev)} – ${fmt.format(now)} (up to today)`;
}

export function GithubContributions() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const containerHeight = "min-h-[200px]";

  return (
    <div className={`relative min-w-0 w-full max-w-full overflow-hidden rounded-xl ${containerHeight}`}>
      <BorderBeam
        duration={6}
        size={400}
        className="from-transparent via-zinc-400 to-transparent"
      />
      <BorderBeam
        duration={6}
        delay={3}
        size={400}
        className="from-transparent via-slate-300 to-transparent"
      />
      <motion.div
        className={`flex flex-col items-center justify-center w-full overflow-hidden rounded-xl border border-border/60 bg-card/40 p-4 transition-all duration-300 hover:border-border hover:bg-card/70 hover:shadow-lg ${containerHeight}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {!mounted ? (
          <div className="w-full h-[160px] rounded-lg bg-muted/50 animate-pulse" />
        ) : (
          <div className="flex w-full flex-col items-center gap-2">
            <span className="text-[11px] font-medium text-muted-foreground">
              {getRecentRangeLabel()}
            </span>
            <div
              className="flex w-full min-w-0 justify-center overflow-x-auto pb-1"
              role="region"
              aria-label="GitHub contribution calendar up to today"
              tabIndex={0}
            >
              <GitHubCalendar
                username="Yamuna-b"
                transformData={selectLastTwoMonths}
                labels={{
                  totalCount: "{{count}} contributions in the last 2 months",
                }}
                colorScheme={resolvedTheme as "light" | "dark"}
                fontSize={12}
                blockSize={14}
                blockMargin={4}
                style={{ margin: "0 auto" }}
                theme={{
                  dark: ["#161b22", "#3a3f47", "#6b7280", "#b0b8c4", "#e5e7eb"],
                  light: ["#ebedf0", "#9ca3af", "#6b7280", "#4b5563", "#374151"],
                }}
              />
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
