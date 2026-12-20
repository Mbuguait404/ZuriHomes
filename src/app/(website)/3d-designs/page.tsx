import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { DesignGallery } from "@/components/media/DesignGallery";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "3D Designs",
  description: `3D exterior and interior visualisation, renders, landscape views and walkthrough animations by ${site.name}.`,
  alternates: { canonical: "/3d-designs" },
};

export default function Designs3DPage() {
  return (
    <>
      <PageHeader eyebrow="3D designs" title={<>See it <em>before it is built</em></>} intro="Exterior and interior visualisation, realistic renders, landscape views and walkthroughs. The images below are placeholders until the portfolio is supplied." />
      <section className="pb-24 md:pb-32">
        <div className="container-arch">
          <DesignGallery />
          <div className="hairline mt-24 flex flex-col items-start justify-between gap-6 border-t pt-10 md:flex-row md:items-center">
            <p className="display text-[clamp(1.8rem,3.4vw,2.8rem)]">Need a 3D visual for your project?</p>
            <ButtonLink href="/get-a-quote?service=3d-design">Request a quote</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
