"use client";

import { useEffect, useState } from "react";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { ExternalLink } from "lucide-react";

interface LiveGitHubStats {
  contributionsLastYear: number | null;
}

interface LiveLeetCodeStats {
  totalSolved: number;
  easy: number;
  medium: number;
  hard: number;
  contestRating: number;
  maxStreak: number;
}

let githubPromise: Promise<LiveGitHubStats | null> | null = null;
let leetcodePromise: Promise<LiveLeetCodeStats | null> | null = null;

function fetchGitHubOnce(): Promise<LiveGitHubStats | null> {
  if (!githubPromise) {
    githubPromise = fetch("/api/github-stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) =>
        json && typeof json.contributionsLastYear === "number"
          ? { contributionsLastYear: json.contributionsLastYear }
          : null
      )
      .catch(() => null);
  }
  return githubPromise;
}

function fetchLeetCodeOnce(): Promise<LiveLeetCodeStats | null> {
  if (!leetcodePromise) {
    leetcodePromise = fetch("/api/leetcode-stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) =>
        json && typeof json.totalSolved === "number"
          ? {
              totalSolved: json.totalSolved,
              easy: json.easy,
              medium: json.medium,
              hard: json.hard,
              contestRating: json.contestRating,
              maxStreak: json.maxStreak,
            }
          : null
      )
      .catch(() => null);
  }
  return leetcodePromise;
}

export function useLiveGitHubContributions(fallback = 156) {
  const [count, setCount] = useState<number>(fallback);

  useEffect(() => {
    fetchGitHubOnce().then((res) => {
      if (res?.contributionsLastYear != null) {
        setCount(res.contributionsLastYear);
      }
    });
  }, []);

  return count;
}

export function useLiveLeetCodeStats(): LiveLeetCodeStats {
  const [stats, setStats] = useState<LiveLeetCodeStats>({
    totalSolved: DATA.leetCodeStats.totalSolved,
    easy: DATA.leetCodeStats.easy,
    medium: DATA.leetCodeStats.medium,
    hard: DATA.leetCodeStats.hard,
    contestRating: DATA.leetCodeStats.contestRating,
    maxStreak: DATA.leetCodeStats.maxStreak,
  });

  useEffect(() => {
    fetchLeetCodeOnce().then((res) => {
      if (res) {
        setStats(res);
      }
    });
  }, []);

  return stats;
}

export function LiveHeroStats() {
  const githubCount = useLiveGitHubContributions(156);
  const leetcode = useLiveLeetCodeStats();

  const items = DATA.stats.map((stat) => {
    if (stat.label.toLowerCase().includes("github contributions")) {
      return { ...stat, value: String(githubCount) };
    }
    if (stat.label.toLowerCase().includes("leetcode")) {
      return { ...stat, value: String(leetcode.totalSolved) };
    }
    return stat;
  });

  return (
    <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-xs sm:text-sm text-muted-foreground">
      {items.map((stat, i) => (
        <li key={stat.label} className="flex items-baseline gap-x-3">
          <a
            href={stat.href}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap hover:underline flex items-baseline gap-1.5"
          >
            <span className="font-bold tabular-nums text-foreground">{stat.value}</span>{" "}
            <span className="text-muted-foreground">{stat.label}</span>
          </a>
          {i < items.length - 1 && (
            <span aria-hidden className="hidden text-muted-foreground/40 sm:inline">
              ·
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function LiveGitHubSubtitle() {
  const count = useLiveGitHubContributions(156);
  return (
    <p className="text-xs text-muted-foreground">
      {count} contributions in the last year
    </p>
  );
}

export function LiveLeetCodeCard() {
  const stats = useLiveLeetCodeStats();

  return (
    <div className="min-w-0 w-full rounded-xl border border-border/60 bg-card/40 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Icons.leetcode className="size-6 text-amber-500" />
          <div>
            <h3 className="text-sm font-semibold">LeetCode Profile</h3>
            <p className="text-xs text-muted-foreground">@{DATA.leetCodeStats.username}</p>
          </div>
        </div>
        <a
          href={DATA.leetCodeStats.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-primary hover:underline inline-flex items-center gap-1"
        >
          View Profile <ExternalLink className="size-3" />
        </a>
      </div>

      <div className="grid grid-cols-2 min-[420px]:grid-cols-4 gap-2 text-center pt-2">
        <div className="rounded-lg bg-background/60 p-2 border border-border/40">
          <span className="text-lg font-bold text-foreground">{stats.totalSolved}</span>
          <p className="text-[10px] text-muted-foreground">Total Solved</p>
        </div>
        <div className="rounded-lg bg-emerald-500/10 p-2 border border-emerald-500/20">
          <span className="text-lg font-bold text-emerald-500">{stats.easy}</span>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-400">Easy</p>
        </div>
        <div className="rounded-lg bg-amber-500/10 p-2 border border-amber-500/20">
          <span className="text-lg font-bold text-amber-500">{stats.medium}</span>
          <p className="text-[10px] text-amber-600 dark:text-amber-400">Medium</p>
        </div>
        <div className="rounded-lg bg-rose-500/10 p-2 border border-rose-500/20">
          <span className="text-lg font-bold text-rose-500">{stats.hard}</span>
          <p className="text-[10px] text-rose-600 dark:text-rose-400">Hard</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground pt-1 border-t border-border/40">
        <span><strong>Rating:</strong> {stats.contestRating}</span>
        <span><strong>Max Streak:</strong> {stats.maxStreak} days</span>
      </div>
    </div>
  );
}
