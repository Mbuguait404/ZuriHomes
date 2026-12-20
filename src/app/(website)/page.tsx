import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { FeaturedPlans } from "@/components/home/FeaturedPlans";
import { ServicesIndex } from "@/components/home/ServicesIndex";
import { MachineryHire } from "@/components/home/MachineryHire";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { Philosophy } from "@/components/home/Philosophy";
import { Process } from "@/components/home/Process";
import { ConsultationCta } from "@/components/home/ConsultationCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedPlans />
      <ServicesIndex />
      <MachineryHire />
      <SelectedProjects />
      <Philosophy />
      <Process />
      {/* Testimonials intentionally omitted until real, consented content is supplied. */}
      <ConsultationCta />
    </>
  );
}
