import { whyChooseUs } from "@config/site";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section bg-ink-900/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why choose us"
          title="Built to make you look good"
          subtitle="We treat your project like our own — obsessing over speed, detail and results."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <div key={item.title} className="card flex gap-4">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-300 ring-1 ring-brand-500/20">
                <Icon name={item.icon} size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
