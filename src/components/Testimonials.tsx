import { Quote } from "lucide-react";
import { testimonials, clients } from "@config/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Testimonials() {
  const hasTestimonials = testimonials.length > 0;
  const hasClients = clients.length > 0;

  // Nothing to show yet — render a tasteful placeholder instead of an empty gap.
  if (!hasTestimonials && !hasClients) {
    return (
      <section id="testimonials" className="section bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by great teams"
            subtitle="We're just getting started — your success story could be the first one featured here. Let's build something worth talking about."
          />
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our clients say"
        />

        {hasTestimonials && (
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={Math.min(i, 5) * 70}>
                <figure className="card h-full">
                  <Quote className="text-brand-600" size={26} />
                  <blockquote className="mt-4 text-neutral-700">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-neutral-900">
                      {t.name}
                    </span>
                    <span className="text-neutral-500">
                      {" "}
                      — {t.role}, {t.company}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}

        {hasClients && (
          <div className="mt-14">
            <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Companies we&apos;ve worked with
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {clients.map((c) => (
                <span
                  key={c.name}
                  className="text-lg font-semibold text-neutral-500"
                >
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
