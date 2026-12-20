import { cn } from "@/lib/utils";

/** CSS-only entrance for first-viewport content (works without JS; reduced-motion handled globally). */
export function Rise({
  as: Tag = "div",
  delay = 0,
  className,
  children,
}: {
  as?: "div" | "span" | "p";
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={cn("rise", className)} style={{ "--rise-delay": `${delay}s` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
