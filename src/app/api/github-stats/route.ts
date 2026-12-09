import { NextResponse } from "next/server";

// Next 15 no longer caches GET route handlers by default; declare it.
export const revalidate = 900;

const GITHUB_USERNAME = "Yamuna-b";
const CACHE_MAX_AGE = 900; // 15 minutes

export async function GET() {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      // GitHub rejects requests without a User-Agent with 403. Node's fetch
      // sends one implicitly; the Cloudflare Workers runtime does not.
      "User-Agent": "yamuna-portfolio",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [profileRes, contribRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: CACHE_MAX_AGE },
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`, {
        next: { revalidate: CACHE_MAX_AGE },
      }),
    ]);

    if (profileRes.status !== "fulfilled" || !profileRes.value.ok) {
      const status = profileRes.status === "fulfilled" ? profileRes.value.status : 502;
      return NextResponse.json(
        { error: "Failed to fetch GitHub data" },
        { status }
      );
    }

    const data = await profileRes.value.json();

    let contributionsLastYear: number | null = null;
    if (contribRes.status === "fulfilled" && contribRes.value.ok) {
      const contribJson = await contribRes.value.json();
      if (typeof contribJson?.total?.lastYear === "number") {
        contributionsLastYear = contribJson.total.lastYear;
      }
    }

    return NextResponse.json(
      {
        name: data.name,
        login: data.login,
        avatar_url: data.avatar_url,
        bio: data.bio,
        followers: data.followers,
        following: data.following,
        public_repos: data.public_repos,
        html_url: data.html_url,
        contributionsLastYear,
      },
      {
        headers: {
          "Cache-Control": `public, s-maxage=${CACHE_MAX_AGE}, stale-while-revalidate=300`,
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
