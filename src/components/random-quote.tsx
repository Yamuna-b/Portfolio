"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

type Phase = "typing" | "pausing" | "deleting";

export function RandomQuote({ quotes }: { quotes: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [isHovered, setIsHovered] = useState(false);

  const currentQuote = quotes[index] ?? "";

  useEffect(() => {
    if (!currentQuote) return;

    if (phase === "typing") {
      if (charCount < currentQuote.length) {
        const timer = window.setTimeout(() => {
          setCharCount((c) => Math.min(c + 1, currentQuote.length));
        }, 25);
        return () => window.clearTimeout(timer);
      }
      setPhase("pausing");
      return;
    }

    if (phase === "pausing") {
      if (isHovered || quotes.length <= 1) return;
      const timer = window.setTimeout(() => {
        setPhase("deleting");
      }, 2400);
      return () => window.clearTimeout(timer);
    }

    if (phase === "deleting") {
      if (charCount > 0) {
        const timer = window.setTimeout(() => {
          setCharCount((c) => Math.max(c - 2, 0));
        }, 12);
        return () => window.clearTimeout(timer);
      }
      setIndex((prev) => (prev + 1) % quotes.length);
      setPhase("typing");
    }
  }, [charCount, currentQuote, isHovered, phase, quotes.length]);

  const jumpToQuote = (nextIndex: number) => {
    if (quotes.length <= 1) return;
    setIndex(nextIndex % quotes.length);
    setCharCount(0);
    setPhase("typing");
  };

  const handleNext = () => {
    jumpToQuote((index + 1) % quotes.length);
  };

  const visibleText = currentQuote.slice(0, charCount);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group max-w-2xl rounded-r-xl border-l-2 border-primary/50 bg-muted/25 px-3.5 py-2.5 transition-colors hover:border-primary hover:bg-muted/40"
    >
      <div className="flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={handleNext}
          title="Click for next quote"
          className="flex min-h-[2.75rem] flex-1 items-start gap-2 text-left font-serif text-xs italic text-foreground/85 sm:text-sm"
        >
          <Quote className="mt-0.5 size-3.5 shrink-0 text-primary/70 transition-colors group-hover:text-primary" />
          <span>
            “{visibleText}
            <span
              aria-hidden="true"
              className={cn(
                "ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] bg-primary",
                phase === "pausing" ? "animate-pulse" : "opacity-100"
              )}
            />
            {charCount === currentQuote.length ? "”" : ""}
          </span>
        </button>

        {quotes.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next quote"
            title="Next quote"
            className="mt-0.5 inline-flex shrink-0 items-center gap-0.5 rounded-full border border-border/60 bg-background/70 px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <span>
              {index + 1}/{quotes.length}
            </span>
            <ChevronRight className="size-3" />
          </button>
        )}
      </div>

      {quotes.length > 1 && (
        <div className="mt-1.5 flex items-center gap-1.5 pl-5">
          {quotes.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => jumpToQuote(i)}
              aria-label={`Show quote ${i + 1}`}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                i === index
                  ? "w-5 bg-primary"
                  : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
