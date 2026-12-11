/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown } from "lucide-react";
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
function entryKey(work: (typeof DATA.work)[number]) {
  return `${work.company}|${work.title}|${work.start}`;
}

const OPEN_BY_DEFAULT = 5;

export default function WorkSection() {
  // The most recent jobs start open. The rest open on click or with "Expand all".
  const openByDefault = DATA.work.slice(0, OPEN_BY_DEFAULT).map(entryKey);
  const allKeys = DATA.work.map(entryKey);
  const [open, setOpen] = useState<string[]>(openByDefault);
  const allOpen = open.length === allKeys.length;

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
    <Accordion type="multiple" value={open} onValueChange={setOpen} className="w-full grid gap-4">
      {DATA.work.map((work) => (
        <AccordionItem
          key={entryKey(work)}
          value={entryKey(work)}
          className="w-full border-b-0 grid gap-2"
        >
          <AccordionTrigger className="hover:no-underline -mx-2 px-2 py-1.5 cursor-pointer transition-colors rounded-lg hover:bg-muted/60 group [&>svg]:hidden">
            <div className="flex items-center gap-x-3 justify-between w-full text-left">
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
                    {work.start} - {work.end}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs tabular-nums text-muted-foreground text-right flex-none">
                <span className="hidden sm:inline">
                  {work.start} - {work.end}
                </span>
                {/* Always visible, so it is clear every entry opens for details. */}
                <span className="size-7 rounded-full border bg-background flex items-center justify-center flex-none group-hover:bg-muted transition-colors">
                  <ChevronDown className="size-4 stroke-2 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-13 md:ml-15 text-xs sm:text-sm text-muted-foreground">
            <ul className="list-disc pl-4 space-y-1">
              {work.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
    </div>
  );
}
