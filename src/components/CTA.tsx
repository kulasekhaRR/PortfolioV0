import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@config/site";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section className="section">
      <div className="container-x">
        <Reveal y={30}>
        <div className="relative overflow-hidden rounded-3xl bg-neutral-900 px-6 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-brand-600/10 blur-3xl" />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to build something great?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-neutral-300">
              Tell us about your project and we&apos;ll get back to you within
              one business day with ideas and a clear quote.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-100 active:scale-[0.99] sm:w-auto"
              >
                Get a free quote <ArrowRight size={18} />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 active:scale-[0.99] sm:w-auto"
              >
                Email us directly
              </a>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
