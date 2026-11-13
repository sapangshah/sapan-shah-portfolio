"use client";

import { ArrowUpIcon } from "./Icons";

export function BackToTop() {
  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button type="button" className="btn btn--ghost btn--sm back-to-top" onClick={scrollToTop}>
      Back to top
      <ArrowUpIcon size={16} />
    </button>
  );
}
