import { process } from "@config/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="How we work"
          title="A simple, transparent process"
          subtitle="Four clear steps that keep your project on time, on budget and stress-free."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={Math.min(i, 5) * 90}>
              <div className="card group relative h-full">
                <div className="text-4xl font-black text-brand-500/30 transition-colors duration-300 group-hover:text-brand-600/60">
                  {p.step}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-neutral-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-500">{p.description}</p>
                {i < process.length - 1 && (
                  <div className="absolute right-4 top-8 hidden text-brand-500/40 lg:block">
                    →
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
