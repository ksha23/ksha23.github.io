import Link from "next/link";
import { DATA } from "@/data/resume";

// Same link style as the links in the About text.
const linkClass =
  "text-foreground underline underline-offset-4 hover:text-muted-foreground transition-colors";

export default function ContactSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <h2 className="text-xl font-bold">Contact</h2>
      <p className="text-muted-foreground">
        Email me at{" "}
        <Link href={`mailto:${DATA.contact.email}`} className={linkClass}>
          {DATA.contact.email}
        </Link>
        , or find me on{" "}
        <Link href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
          LinkedIn
        </Link>{" "}
        and{" "}
        <Link href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
          GitHub
        </Link>
        . My{" "}
        {/* No prefetch: the PDF is a file, not a page, so a prefetch only returns a 404. */}
        <Link href="/Kyle_Sha_Resume.pdf" prefetch={false} target="_blank" rel="noopener noreferrer" className={linkClass}>
          resume
        </Link>{" "}
        is a one-page PDF.
      </p>
    </div>
  );
}
