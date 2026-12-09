"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";

export function RandomQuote({ quotes }: { quotes: readonly string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (quotes.length > 1) {
      setIndex(Math.floor(Math.random() * quotes.length));
    }
  }, [quotes.length]);

  const nextQuote = () => {
    if (quotes.length > 1) {
      setIndex((prev) => (prev + 1) % quotes.length);
    }
  };

  return (
    <button
      type="button"
      onClick={nextQuote}
      title="Click for another quote"
      className="group inline-flex max-w-2xl items-start gap-2 border-l-2 border-primary/40 pl-3 text-left font-serif text-xs sm:text-sm italic text-muted-foreground/85 transition-colors hover:border-primary hover:text-foreground"
    >
      <Quote className="mt-0.5 size-3.5 shrink-0 text-primary/60 group-hover:text-primary" />
      <span>“{quotes[index]}”</span>
    </button>
  );
}
