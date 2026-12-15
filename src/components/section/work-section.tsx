/* eslint-disable @next/next/no-img-element */
"use client";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { DATA } from "@/data/resume";
import { ChevronDown, Play } from "lucide-react";
import { cn } from "@/lib/utils";

// Company logo, or the company's initials in the same circle when there is no logo.
function LogoImage({ src, alt, initials }: { src: string; alt: string; initials: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-10 md:size-12 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center text-xs font-semibold text-muted-foreground">
        {initials}
      </div>
    );
  }

  return (
    // Logos are pre-fitted to a circle (assets/logos/make_round.py), so they fill the slot.
    <div className="size-10 md:size-12 border rounded-full shadow ring-2 ring-border overflow-hidden flex-none bg-white flex items-center justify-center">
      <img
        src={src}
        alt={alt}
        className="size-full object-contain"
        onError={() => setImageError(true)}
      />
    </div>
  );
}

// A company can appear twice (two roles), so each entry is keyed by company, title and start.
function entryKey(work: { company: string; title: string; start: string }) {
  return `${work.company}|${work.title}|${work.start}`;
}

// "Start - End", or just the start text for a role that has not begun ("Starting Jan 2027").
function dateRange(work: { start: string; end: string }) {
  return work.end ? `${work.start} - ${work.end}` : work.start;
}

function hasDetails(work: { bullets: string[]; video?: unknown }) {
  return work.bullets.length > 0 || Boolean(work.video);
}

// A video thumbnail that swaps to YouTube's privacy-enhanced player only when clicked,
// so nothing loads from YouTube until a visitor asks for it.
function VideoPreview({ youtubeId, title, thumbnail }: { youtubeId: string; title: string; thumbnail: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="mt-3 w-full max-w-md">
      <div className="relative aspect-video overflow-hidden rounded-lg border bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 size-full cursor-pointer"
            aria-label={`Play video: ${title}`}
          >
            <img src={thumbnail} alt="" className="size-full object-cover" loading="lazy" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-black/70 text-white transition-colors group-hover:bg-red-600">
                <Play className="ml-0.5 size-6 fill-current" />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-1.5 text-xs text-muted-foreground">
        {title}.{" "}
        <a
          href={`https://www.youtube.com/watch?v=${youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground"
        >
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  );
}

type Work = (typeof DATA.work)[number];

const OPEN_DURATION_MS = 200;

// One job. Closed, it shows the first three lines of its bullets, ending in "…" when there is more.
// Open, it shows every bullet and the video, if any.
function WorkEntry({ work, open, onToggle }: { work: Work; open: boolean; onToggle: () => void }) {
  const detailsId = useId();
  const detailsRef = useRef<HTMLDivElement>(null);
  // Whether the bullets run past three lines. Unknown (null) until measured in the browser.
  const [overflows, setOverflows] = useState<boolean | null>(null);
  // Height of the three-line preview, where the open animation starts.
  const previewHeight = useRef(0);
  const hasMore = Boolean(work.video) || overflows === true;

  // Measure while closed, and again when the width changes the line breaks.
  useLayoutEffect(() => {
    const details = detailsRef.current;
    if (!details || open) return;
    const measure = () => {
      previewHeight.current = details.clientHeight;
      setOverflows(details.scrollHeight > details.clientHeight + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(details);
    return () => observer.disconnect();
  }, [open]);

  // Grow from the preview to the full height when opened. Closing is instant.
  useLayoutEffect(() => {
    const details = detailsRef.current;
    if (!details || !open || previewHeight.current === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    details.animate(
      [{ height: `${previewHeight.current}px` }, { height: `${details.scrollHeight}px` }],
      { duration: OPEN_DURATION_MS, easing: "ease-out" }
    );
  }, [open]);

  // Clicking the preview text also opens it, unless the visitor is selecting text.
  const openFromPreview = () => {
    if (open || !hasMore) return;
    if (window.getSelection()?.toString()) return;
    onToggle();
  };

  return (
    <div className="w-full grid">
      <button
        type="button"
        onClick={onToggle}
        disabled={!hasMore}
        aria-expanded={hasMore ? open : undefined}
        aria-controls={hasDetails(work) ? detailsId : undefined}
        className="group -mx-2 px-2 py-1.5 rounded-lg text-left transition-colors enabled:cursor-pointer enabled:hover:bg-muted/60"
      >
        <div className="flex items-center gap-x-3 justify-between w-full">
          <div className="flex items-center gap-x-3 flex-1 min-w-0">
            <LogoImage src={work.logoUrl} alt={work.company} initials={work.initials} />
            <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
              <div className="font-semibold leading-none flex items-center gap-2">
                {work.company}
              </div>
              <div className="font-sans text-sm text-muted-foreground">
                {work.title}
              </div>
              <div className="sm:hidden text-xs tabular-nums text-muted-foreground">
                {dateRange(work)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs tabular-nums text-muted-foreground text-right flex-none">
            <span className="hidden sm:inline">
              {dateRange(work)}
            </span>
            {/* Always visible on entries with more to read. Hidden until measured, so it never flickers. */}
            {hasDetails(work) && (
              <span
                className={cn(
                  "size-7 rounded-full border bg-background flex items-center justify-center flex-none group-hover:bg-muted transition-colors",
                  !hasMore && "invisible"
                )}
              >
                <ChevronDown className={cn("size-4 stroke-2 transition-transform duration-200", open && "rotate-180")} />
              </span>
            )}
          </div>
        </div>
      </button>
      {hasDetails(work) && (
        <div
          id={detailsId}
          ref={detailsRef}
          onClick={openFromPreview}
          className={cn(
            "pt-2 ml-13 md:ml-15 text-xs sm:text-sm text-muted-foreground overflow-hidden",
            !open && "line-clamp-3",
            !open && hasMore && "cursor-pointer"
          )}
        >
          <ul className="list-disc pl-4 space-y-1">
            {work.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          {open && work.video && <VideoPreview {...work.video} />}
        </div>
      )}
    </div>
  );
}

export default function WorkSection() {
  // Every entry starts as a three-line preview. Entries open on click or with "Expand all".
  const allKeys = DATA.work.filter(hasDetails).map(entryKey);
  const [open, setOpen] = useState<string[]>([]);
  const allOpen = allKeys.every((key) => open.includes(key));

  const toggle = (key: string) => {
    setOpen((keys) => (keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]));
  };

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold">Work Experience</h2>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? [] : allKeys)}
          className="text-xs text-muted-foreground hover:text-foreground border rounded-full px-3 py-1 transition-colors"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <div className="w-full grid gap-4">
        {DATA.work.map((work) => (
          <WorkEntry
            key={entryKey(work)}
            work={work}
            open={open.includes(entryKey(work))}
            onToggle={() => toggle(entryKey(work))}
          />
        ))}
      </div>
    </div>
  );
}
