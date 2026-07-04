import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@config/site";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Services({ showAll = false }: { showAll?: boolean }) {
  const list = showAll ? services : services.slice(0, 6);
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="What we do"
          title="Services that cover the full journey"
          subtitle="From the first sketch to launch and beyond — everything you need to build and grow online, under one roof."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <Reveal key={s.slug} delay={Math.min(i, 5) * 70}>
              <div
                id={s.slug}
                className="card group h-full scroll-mt-24"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                  <Icon name={s.icon} />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 transition-colors group-hover:text-brand-700">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-500">{s.short}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-neutral-600"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {!showAll && (
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              View all services
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
