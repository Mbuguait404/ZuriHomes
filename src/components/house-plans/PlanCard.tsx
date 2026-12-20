import Link from "next/link";
import { BedDouble, Bath, Layers, Ruler } from "lucide-react";
import { PlaceholderFrame } from "@/components/media/PlaceholderFrame";
import { categoryName, startingPrice, type Plan } from "@/content/plans";
import { formatKes } from "@/lib/money";
import { cn } from "@/lib/utils";

type Props = {
  plan: Plan;
  /** Aspect of the image: tall for feature placement, wide for secondary. */
  ratio?: "tall" | "wide" | "square";
  className?: string;
};

const ratios = { tall: "aspect-[4/5]", wide: "aspect-[4/3]", square: "aspect-square" } as const;

export function PlanCard({ plan, ratio = "wide", className }: Props) {
  const specs = [
    { icon: BedDouble, value: plan.bedrooms, label: "Beds" },
    { icon: Bath, value: plan.bathrooms, label: "Baths" },
    { icon: Layers, value: plan.floors, label: plan.floors === 1 ? "Floor" : "Floors" },
    { icon: Ruler, value: `${plan.areaSqm} m²`, label: "Approx." },
  ];

  return (
    <article className={cn("group", className)}>
      <Link href={`/house-plans/${plan.slug}`} className="block" aria-label={`${plan.title}, reference ${plan.reference}`}>
        <div className={cn("relative overflow-hidden", ratios[ratio])}>
          <div className="h-full w-full transition-transform duration-[1200ms] ease-[var(--ease-arch)] group-hover:scale-[1.03]">
            <PlaceholderFrame
              variant={plan.variant}
              tone={plan.tone}
              label={false}
              alt={`Placeholder render for demo plan ${plan.title}`}
            />
          </div>
          {plan.isDemo && <span className="label absolute left-0 top-0 bg-ivory px-3 py-2 text-charcoal">Demo plan</span>}
        </div>

        <div className="mt-5 flex items-baseline justify-between gap-4">
          <p className="label text-forest">
            {plan.reference} <span className="mx-2 text-ink-muted">/</span>
            <span className="text-ink-muted">{categoryName(plan.category)}</span>
          </p>
          <p className="label tabular text-ink-muted">{startingPrice(plan) === null ? "Price on enquiry" : `From ${formatKes(startingPrice(plan)!)}`}</p>
        </div>
        <h3 className="display mt-2 text-[2rem] md:text-[2.4rem]">{plan.title}</h3>

        <dl className="hairline mt-5 grid grid-cols-4 border-t pt-4 text-charcoal">
          {specs.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col gap-1.5">
              <dt className="sr-only">{label}</dt>
              <Icon aria-hidden className="size-4 text-forest" strokeWidth={1.25} />
              <dd className="tabular text-[0.95rem] font-medium leading-none">
                {value}
                <span aria-hidden className="label ml-1 hidden text-[0.6rem] font-normal text-ink-muted xl:inline">{label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Link>
    </article>
  );
}
