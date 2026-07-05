import { techStack, content } from "@config/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function TechStack() {
  return (
    <section id="technologies" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow={content.techStack.eyebrow}
          title={content.techStack.title}
          subtitle={content.techStack.subtitle}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map((group, i) => (
            <Reveal key={group.category} delay={Math.min(i, 5) * 70}>
              <div className="card h-full">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-700">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-neutral-200 bg-neutral-100 px-3 py-1.5 text-sm text-neutral-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
