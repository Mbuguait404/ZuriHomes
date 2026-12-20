import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * TEMPORARY text wordmark. Replace this single file with the real logo
 * (SVG) once the brand is confirmed. Nothing else references the design.
 */
export function Wordmark({ className, stacked = false }: { className?: string; stacked?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={cn("group inline-flex items-baseline gap-3", stacked && "flex-col gap-1", className)}
    >
      <span className="font-display text-[1.65rem] font-medium leading-none tracking-[-0.01em]">
        {site.shortName}
      </span>
      <span className="label hidden opacity-70 sm:inline-block">{site.descriptor}</span>
    </Link>
  );
}
