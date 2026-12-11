import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { DATA } from "@/data/resume";

// Publications as a plain list in the same style as the other sections.
// Kyle's own name is bold in each author list.
export default function PublicationsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <div className="flex items-center w-full">
        <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
          <span className="text-background text-sm font-medium">Publications</span>
        </div>
        <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>
      <ol className="flex flex-col gap-6">
        {DATA.publications.map((pub) => (
          <li key={pub.title} className="flex flex-col gap-1.5">
            <h3 className="font-semibold leading-snug">{pub.title}</h3>
            <p className="text-sm text-muted-foreground">
              {pub.authors.map((author, i) => (
                <span key={author + i}>
                  {i === pub.self ? (
                    <span className="font-semibold text-foreground">{author}</span>
                  ) : (
                    author
                  )}
                  {i < pub.authors.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
            <p className="text-xs text-muted-foreground">
              <span className="italic">{pub.venue}</span>, {pub.year}
            </p>
            {pub.links.length > 0 && (
              <div className="mt-1 flex flex-row flex-wrap items-start gap-2">
                {pub.links.map((link) => (
                  <Link
                    href={link.href}
                    key={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Badge className="flex items-center gap-1.5 text-xs bg-primary text-primary-foreground">
                      {link.icon}
                      {link.title}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
