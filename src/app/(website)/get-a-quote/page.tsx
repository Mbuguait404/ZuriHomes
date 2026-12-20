import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { getPlanByReference } from "@/content/plans";
import { getMachine } from "@/content/machinery";
import { enquiryCategories, type EnquiryCategory } from "@/lib/validations";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: "Request a quote for house plans, machinery hire, 3D designs, construction consultancy or a custom architectural design.",
  alternates: { canonical: "/get-a-quote" },
};

const val = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function QuotePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const service = enquiryCategories.find((c) => c.value === val(sp.service))?.value as EnquiryCategory | undefined;
  const plan = getPlanByReference(val(sp.plan));
  const machine = getMachine(val(sp.machine));
  const message = plan
    ? `I am interested in plan ${plan.reference} (${plan.title}). Please share pricing and availability.`
    : machine
      ? `I would like a quote to hire ${machine.name}.`
      : "";

  return (
    <>
      <PageHeader eyebrow="Get a quote" title={<>Tell us what you <em>need</em></>} intro="Choose a category and add a few details. The more we know, the more accurate our reply." />
      <section className="pb-24 md:pb-32">
        <div className="container-arch max-w-4xl">
          <EnquiryForm
            key={`${service}-${plan?.reference}-${machine?.slug}`}
            defaultCategory={plan ? "house-plan" : machine ? "machinery-hire" : (service ?? "general")}
            defaultPlanReference={plan?.reference ?? ""}
            defaultMachine={machine?.slug ?? ""}
            defaultMessage={message}
          />
        </div>
      </section>
    </>
  );
}
