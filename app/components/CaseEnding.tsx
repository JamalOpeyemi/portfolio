import Link from "next/link";
import { resumeUrl } from "../data/links";

// The last thing on every case study: a way to get in touch.
export default function CaseEnding() {
  return (
    <section className="flex flex-col gap-8 border-t border-line px-6 py-16 md:flex-row md:items-center md:justify-between md:px-16 md:py-20">
      <p className="text-4xl font-medium uppercase leading-[0.95] tracking-tighter md:text-5xl">
        Let&apos;s make{" "}
        <span className="font-serif font-normal normal-case italic text-accent">
          something.
        </span>
      </p>
      <div className="flex gap-3">
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 font-mono text-xs uppercase tracking-widest text-background transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Resume ↗
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-foreground/40 px-6 py-3 font-mono text-xs uppercase tracking-widest transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Contact →
        </Link>
      </div>
    </section>
  );
}
