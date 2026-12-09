import { NextResponse } from "next/server";
import { DATA } from "@/data/resume";

export const revalidate = 900;

const LEETCODE_USERNAME = DATA.leetCodeStats.username;
const CACHE_MAX_AGE = 900; // 15 minutes

const LEETCODE_QUERY = `
  query getUserProfile($username: String!) {
    matchedUser(username: $username) {
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
      userCalendar {
        streak
      }
    }
    userContestRanking(username: $username) {
      rating
    }
  }
`;

export async function GET() {
  const fallback = {
    totalSolved: DATA.leetCodeStats.totalSolved,
    easy: DATA.leetCodeStats.easy,
    medium: DATA.leetCodeStats.medium,
    hard: DATA.leetCodeStats.hard,
    contestRating: DATA.leetCodeStats.contestRating,
    maxStreak: DATA.leetCodeStats.maxStreak,
    live: false,
  };

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "yamuna-portfolio",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username: LEETCODE_USERNAME },
      }),
      next: { revalidate: CACHE_MAX_AGE },
    });

    if (!res.ok) {
      return NextResponse.json(fallback, {
        headers: {
          "Cache-Control": `public, s-maxage=300, stale-while-revalidate=300`,
        },
      });
    }

    const json = await res.json();
    const matched = json?.data?.matchedUser;
    const acList: { difficulty: string; count: number }[] =
      matched?.submitStatsGlobal?.acSubmissionNum ?? [];

    if (!matched || acList.length === 0) {
      return NextResponse.json(fallback);
    }

    const byDiff = new Map(acList.map((item) => [item.difficulty, item.count]));
    const totalSolved = byDiff.get("All") ?? fallback.totalSolved;
    const easy = byDiff.get("Easy") ?? fallback.easy;
    const medium = byDiff.get("Medium") ?? fallback.medium;
    const hard = byDiff.get("Hard") ?? fallback.hard;
    const rawRating = json?.data?.userContestRanking?.rating;
    const contestRating =
      typeof rawRating === "number" ? Math.round(rawRating) : fallback.contestRating;
    const streak = matched?.userCalendar?.streak;
    const maxStreak =
      typeof streak === "number" && streak > 0
        ? Math.max(streak, fallback.maxStreak)
        : fallback.maxStreak;

    return NextResponse.json(
      {
        totalSolved,
        easy,
        medium,
        hard,
        contestRating,
        maxStreak,
        live: true,
      },
      {
        headers: {
          "Cache-Control": `public, s-maxage=${CACHE_MAX_AGE}, stale-while-revalidate=300`,
        },
      }
    );
  } catch {
    return NextResponse.json(fallback);
  }
}
