import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";
import { site, whyChooseUs } from "@config/site";
import PageHeader from "@/components/PageHeader";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name} — who we are, what drives us, and why clients trust us with their websites and apps.`,
};

const values = [
  {
    Icon: Target,
    title: "Our mission",
    text: "To make high-quality digital products accessible to every business, big or small, through honest work and modern technology.",
  },
  {
    Icon: Eye,
    title: "Our vision",
    text: "To be the go-to partner for businesses that want a fast, beautiful online presence that actually drives results.",
  },
  {
    Icon: Heart,
    title: "Our values",
    text: "Craftsmanship, transparency, and genuine care for our clients' success in everything we ship.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={`We're ${site.name} — your digital partner`}
        subtitle="A remote-first studio of designers and developers helping businesses build a fast, modern online presence."
      />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-5 text-neutral-600">
            <h2 className="text-2xl font-bold text-neutral-900">Who we are</h2>
            <p>
              {site.name} is a digital studio that designs, builds and maintains
              websites and apps for businesses of every size. We combine clean
              design with modern engineering to ship products that are fast,
              reliable and easy to grow.
            </p>
            <p>
              Whether you need a simple landing page, an e-commerce store, a
              SaaS dashboard or a mobile app, we bring the same obsession with
              quality, performance and detail to every project.
            </p>
            <p>
              We work remotely with clients everywhere, communicate clearly, and
              treat your goals as our own. No jargon, no surprises — just great
              work delivered on time.
            </p>
            <Link
              href="/contact"
              className="btn-primary mt-2 inline-flex w-fit"
            >
              Work with us <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-4">
            {site.stats.map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-6 py-5"
              >
                <span className="text-neutral-500">{s.label}</span>
                <span className="text-2xl font-bold text-neutral-900">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={Math.min(i, 5) * 80}>
                <div className="card group h-full">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                    <v.Icon size={22} />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-500">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <h2 className="text-center text-2xl font-bold text-neutral-900">
            What makes us different
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i, 5) * 70}>
                <div className="card group flex h-full gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                    <Icon name={item.icon} size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-neutral-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
