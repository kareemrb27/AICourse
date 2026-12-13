"use client";

import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { SKILLS_REPORT } from "@/content/skills-2027";
import type { SkillSlideEntry } from "@/lib/skills";

const colors = ["#10b981", "#38bdf8", "#a78bfa", "#fbbf24"];

const arrowClass =
  "inline-flex size-11 items-center justify-center rounded-full border border-line text-lg transition-colors hover:border-accent hover:bg-accent-dim disabled:cursor-default disabled:opacity-35 disabled:hover:border-line disabled:hover:bg-transparent";

// A row of slides that scrolls sideways: one finding from the report on each,
// with the lesson here that teaches the skill. No autoplay; the arrows, a swipe
// or the arrow keys move it.
export function SkillsSlides({ slides }: { slides: SkillSlideEntry[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  function update() {
    const element = track.current;
    if (!element) return;
    setCanPrev(element.scrollLeft > 4);
    setCanNext(element.scrollLeft < element.scrollWidth - element.clientWidth - 4);
  }

  function move(direction: 1 | -1) {
    const element = track.current;
    if (!element) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * element.clientWidth * 0.9, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <section aria-labelledby="skills-title" className="border-x border-t border-line px-6 py-14 sm:px-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">From the research</p>
          <h2 id="skills-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            What employers will want in <span className="text-accent">2027.</span>
          </h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted">
            Seven findings from the World Economic Forum’s latest jobs report, and the lessons here that teach each skill.
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => move(-1)} disabled={!canPrev} aria-label="Previous slides" className={arrowClass}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" onClick={() => move(1)} disabled={!canNext} aria-label="Next slides" className={arrowClass}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div role="region" aria-roledescription="carousel" aria-label="Skills employers want in 2027" className="mt-8">
        <ul
          ref={track}
          onScroll={update}
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:thin] motion-reduce:scroll-auto"
        >
          {slides.map((slide, index) => (
            <li
              key={slide.stat + slide.kicker}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              style={{ "--c": colors[index % colors.length] } as CSSProperties}
              className="flex shrink-0 basis-[84%] snap-start flex-col rounded-xl border border-line border-t-2 border-t-[var(--c)] bg-surface p-6 sm:basis-[calc((100%-16px)/2)] lg:basis-[calc((100%-32px)/3)]"
            >
              <p className="label !text-[var(--c)]">{slide.kicker}</p>
              <p className="mt-4 text-6xl font-light leading-none tracking-[-0.03em] tabular-nums" style={{ color: "var(--c)" }}>
                {slide.stat}
              </p>
              <p className="mt-4 text-[15px] leading-7 text-[#c1c1cf]">{slide.text}</p>
              <div className="mt-auto pt-5">
                <p className="text-xs text-muted">
                  {SKILLS_REPORT.title} · {slide.source}
                </p>
                {slide.learn ? (
                  <div className="mt-3 border-t border-line pt-3">
                    <p className="label !text-[11px]">Learn it here</p>
                    <Link
                      href={slide.learn.href}
                      className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:underline"
                      style={{ color: "var(--c)" }}
                    >
                      {slide.learn.label} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 max-w-3xl text-xs leading-5 text-muted">
        Source: {SKILLS_REPORT.publisher},{" "}
        <a
          href={SKILLS_REPORT.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          {SKILLS_REPORT.title}
          <span className="sr-only"> (PDF, opens in a new tab)</span>
        </a>{" "}
        (December 2026), based on its survey of employers. The figures are what employers say and expect, not a forecast for any one job. This site is independent and not affiliated with the World Economic Forum.
      </p>
    </section>
  );
}
