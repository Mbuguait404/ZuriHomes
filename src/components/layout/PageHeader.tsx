import { Rise } from "@/components/motion/Rise";
import { cn } from "@/lib/utils";

/** Editorial page opener: oversized serif title with an offset supporting column. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  aside,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("pb-14 pt-[calc(var(--header-h)+3.5rem)] md:pb-20 md:pt-[calc(var(--header-h)+5.5rem)]", className)}>
      <div className="container-arch grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Rise>
            <p className="label text-forest">{eyebrow}</p>
          </Rise>
          <Rise delay={0.08}>
            <h1 className="display mt-5 text-[clamp(2.8rem,7.5vw,7rem)]">{title}</h1>
          </Rise>
        </div>
        {(intro || aside) && (
          <Rise delay={0.16} className="self-end lg:col-span-4">
            {intro && <p className="text-ink-muted">{intro}</p>}
            {aside}
          </Rise>
        )}
      </div>
    </section>
  );
}
