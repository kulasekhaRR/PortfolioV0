import type { Metadata } from "next";
import { site, websiteTypes } from "@config/site";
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
        eyebrow="Our services"
        title="Everything you need to build & grow online"
        subtitle="One team for design, development, SEO, hosting and maintenance — so you never have to juggle multiple vendors."
      />

      <Services showAll />

      <section className="section bg-ink-900/40">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Versatility</span>
            <h2 className="heading mt-4">Any kind of website or app</h2>
            <p className="mt-4 text-lg text-slate-400">
              Whatever you have in mind, we can build it. Here are just some of
              the products we deliver.
            </p>
          </div>
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {websiteTypes.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-slate-200"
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
