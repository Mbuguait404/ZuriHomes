import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline" | "text";
type Tone = "light" | "dark"; // surface the button sits on

const base =
  "group inline-flex items-center justify-center gap-3 label transition-colors duration-300 ease-[var(--ease-arch)] select-none";

const styles: Record<Tone, Record<Variant, string>> = {
  light: {
    solid: "bg-charcoal text-ivory px-7 py-4 hover:bg-forest",
    outline: "border border-charcoal/40 text-charcoal px-7 py-4 hover:bg-charcoal hover:text-ivory",
    text: "text-charcoal py-2 link-draw",
  },
  dark: {
    solid: "bg-ivory text-charcoal px-7 py-4 hover:bg-sage hover:text-charcoal",
    outline: "border border-ivory/40 text-ivory px-7 py-4 hover:bg-ivory hover:text-charcoal",
    text: "text-ivory py-2 link-draw",
  },
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  tone?: Tone;
  arrow?: boolean;
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
  tone = "light",
  arrow = true,
  className,
  external,
}: Props) {
  const cls = cn(base, styles[tone][variant], className);
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-[var(--ease-arch)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.5}
        />
      )}
    </>
  );
  if (/^(tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
