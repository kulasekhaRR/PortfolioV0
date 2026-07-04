import { whyChooseUs } from "@config/site";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why choose us"
          title="Built to make you look good"
          subtitle="We treat your project like our own — obsessing over speed, detail and results."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
  );
}
