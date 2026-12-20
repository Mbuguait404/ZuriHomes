"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Field, SelectInput, TextArea, TextInput } from "@/components/forms/fields";
import { enquiryCategories, enquirySchema, type EnquiryInput } from "@/lib/validations";
import { machinery } from "@/content/machinery";
import { site } from "@/content/site";

type Props = {
  defaultCategory?: EnquiryInput["category"];
  defaultPlanReference?: string;
  defaultMachine?: string;
  defaultMessage?: string;
};

type Done = { reference: string; whatsappUrl: string | null };

/** Posts to this app's own /api/enquiries route. Validated on both client and server. */
export function EnquiryForm({ defaultCategory = "general", defaultPlanReference = "", defaultMachine = "", defaultMessage = "" }: Props) {
  const [done, setDone] = useState<Done | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      category: defaultCategory,
      planReference: defaultPlanReference,
      machine: defaultMachine,
      hireStart: "",
      hireDays: "",
      siteLocation: "",
      needsOperator: false,
      needsDelivery: false,
      message: defaultMessage,
      website: "",
    },
  });
  const category = useWatch({ control, name: "category" });

  async function onSubmit(values: EnquiryInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string; fields?: Record<string, string[]>; reference?: string; whatsappUrl?: string | null };
      if (!res.ok || !json.ok) {
        if (json.fields) {
          for (const [k, v] of Object.entries(json.fields)) setError(k as keyof EnquiryInput, { message: v[0] });
        }
        setServerError(json.error ?? "Something went wrong. Please try again.");
        return;
      }
      setDone({ reference: json.reference ?? "", whatsappUrl: json.whatsappUrl ?? null });
      reset();
    } catch {
      setServerError("Network problem. Please check your connection and try again.");
    }
  }

  if (done) {
    return (
      <div role="status" className="border border-forest/40 bg-ivory-deep p-8">
        <p className="label text-forest">Enquiry received</p>
        <h2 className="display mt-3 text-[2.2rem]">Thank you.</h2>
        <p className="mt-4 text-ink-muted">
          Your enquiry <strong className="tabular text-charcoal">{done.reference}</strong> has been recorded. We will get back to you using the details you gave.
          For the quickest reply you can also continue on WhatsApp.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {done.whatsappUrl && (
            <a href={done.whatsappUrl} target="_blank" rel="noopener noreferrer" className="label bg-charcoal px-7 py-4 text-center text-ivory transition-colors hover:bg-forest">
              Continue on WhatsApp
            </a>
          )}
          <button type="button" onClick={() => setDone(null)} className="label border border-charcoal/40 px-7 py-4 transition-colors hover:bg-charcoal hover:text-ivory">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const err = (k: keyof EnquiryInput) => errors[k]?.message as string | undefined;
  const a11y = (k: keyof EnquiryInput) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-x-8 gap-y-7 md:grid-cols-2">
      {/* Honeypot, hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <Field label="Full name" htmlFor="fullName" error={err("fullName")}>
        <TextInput id="fullName" autoComplete="name" {...a11y("fullName")} {...register("fullName")} />
      </Field>
      <Field label="Email" htmlFor="email" error={err("email")}>
        <TextInput id="email" type="email" autoComplete="email" {...a11y("email")} {...register("email")} />
      </Field>
      <Field label="Phone" htmlFor="phone" error={err("phone")}>
        <TextInput id="phone" type="tel" autoComplete="tel" placeholder="+254 ..." {...a11y("phone")} {...register("phone")} />
      </Field>
      <Field label="Enquiry category" htmlFor="category" error={err("category")}>
        <SelectInput id="category" {...register("category")}>
          {enquiryCategories.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </SelectInput>
      </Field>

      {category === "house-plan" && (
        <Field label="Plan reference (optional)" htmlFor="planReference" error={err("planReference")} className="md:col-span-2">
          <TextInput id="planReference" placeholder="e.g. HP001" {...register("planReference")} />
        </Field>
      )}

      {category === "machinery-hire" && (
        <>
          <Field label="Machine" htmlFor="machine" error={err("machine")}>
            <SelectInput id="machine" {...register("machine")}>
              <option value="">Select equipment</option>
              {machinery.map((m) => (
                <option key={m.slug} value={m.slug}>{m.name}</option>
              ))}
            </SelectInput>
          </Field>
          <Field label="Site location" htmlFor="siteLocation" error={err("siteLocation")}>
            <TextInput id="siteLocation" placeholder="Town or area" {...register("siteLocation")} />
          </Field>
          <Field label="Hire start date" htmlFor="hireStart" error={err("hireStart")}>
            <TextInput id="hireStart" type="date" {...register("hireStart")} />
          </Field>
          <Field label="Estimated days" htmlFor="hireDays" error={err("hireDays")}>
            <TextInput id="hireDays" inputMode="numeric" placeholder="e.g. 7" {...register("hireDays")} />
          </Field>
          <div className="flex flex-wrap gap-x-8 gap-y-3 md:col-span-2">
            <label className="flex items-center gap-3 text-[0.95rem]">
              <input type="checkbox" className="size-4 accent-[var(--color-forest)]" {...register("needsOperator")} /> Operator needed
            </label>
            <label className="flex items-center gap-3 text-[0.95rem]">
              <input type="checkbox" className="size-4 accent-[var(--color-forest)]" {...register("needsDelivery")} /> Delivery needed
            </label>
          </div>
        </>
      )}

      <Field label="Message" htmlFor="message" error={err("message")} className="md:col-span-2">
        <TextArea id="message" {...a11y("message")} {...register("message")} />
      </Field>

      {serverError && (
        <p role="alert" className="border-l-2 border-red-800 pl-4 text-[0.95rem] text-red-900 md:col-span-2">
          {serverError} You can also reach us on <a href={`mailto:${site.contact.email}`} className="underline">{site.contact.email}</a>.
        </p>
      )}

      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="label inline-flex items-center gap-3 bg-charcoal px-8 py-4 text-ivory transition-colors hover:bg-forest disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting && <Loader2 aria-hidden className="size-4 animate-spin" />}
          {isSubmitting ? "Sending" : "Send enquiry"}
        </button>
        <p className="mt-4 text-[0.8rem] text-ink-muted">By submitting you agree to us contacting you about this enquiry. See our <Link href="/legal/privacy" className="underline">privacy policy</Link>.</p>
      </div>
    </form>
  );
}
