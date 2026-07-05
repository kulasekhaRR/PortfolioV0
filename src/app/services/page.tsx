import type { Metadata } from "next";
import { site, websiteTypes, content } from "@config/site";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Process from "@/components/Process";
import TechStack from "@/components/TechStack";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Services",
  description: `Web development, design, app development, SEO, hosting and maintenance from ${site.name}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow={content.servicesPage.eyebrow}
        title={content.servicesPage.title}
        subtitle={content.servicesPage.subtitle}
      />

      <Services showAll />

      <section className="section bg-white">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">
              {content.servicesPage.versatilityEyebrow}
            </span>
            <h2 className="heading mt-4">
              {content.servicesPage.versatilityTitle}
            </h2>
            <p className="mt-4 text-lg text-neutral-500">
              {content.servicesPage.versatilitySubtitle}
            </p>
          </div>
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {websiteTypes.map((t) => (
              <span
                key={t}
                className="rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm text-neutral-700"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <TechStack />
      <CTA />
    </>
  );
}
