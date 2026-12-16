/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full h-48 bg-muted" />;
  }

  return (
    // Lazy: the project cards are below the first screen, and several images are animations near 1 MB.
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="w-full h-48 object-cover"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates?: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  status?: string;
  className?: string;
}

// A note such as "Code to be released". It is not a link, so it is styled apart from the black link badges.
function StatusBadge({ status }: { status: string }) {
  return (
    <Badge className="text-xs bg-background/90 text-foreground border border-border" variant="outline">
      {status}
    </Badge>
  );
}

function LinkBadges({ links }: { links: NonNullable<Props["links"]> }) {
  return (
    <>
      {links.map((link, idx) => (
        <Link
          href={link.href}
          key={idx}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          <Badge
            className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
            variant="default"
          >
            {link.icon}
            {link.type}
          </Badge>
        </Link>
      ))}
    </>
  );
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  status,
  className,
}: Props) {
  // Cards without an image or video skip the media block and show their links in the body.
  const hasMedia = Boolean(video || image);
  const media = video ? (
    <video
      src={video}
      poster={image}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-48 object-cover"
    />
  ) : (
    <ProjectImage src={image ?? ""} alt={title} />
  );

  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden transition-all duration-200",
        href && "hover:ring-2 cursor-pointer hover:ring-muted",
        className
      )}
    >
      {hasMedia && (
        <div className="relative shrink-0">
          {href ? (
            <Link href={href} target="_blank" rel="noopener noreferrer" className="block">
              {media}
            </Link>
          ) : (
            media
          )}
          {((links && links.length > 0) || status) && (
            <div className="absolute top-2 right-2 flex flex-wrap gap-2">
              {status && <StatusBadge status={status} />}
              {links && <LinkBadges links={links} />}
            </div>
          )}
        </div>
      )}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            {dates && <time className="text-xs text-muted-foreground">{dates}</time>}
          </div>
          {href && (
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          )}
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {!hasMedia && ((links && links.length > 0) || status) && (
          <div className="flex flex-wrap gap-2">
            {status && <StatusBadge status={status} />}
            {links && <LinkBadges links={links} />}
          </div>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
