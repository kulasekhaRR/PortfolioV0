import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@config/site";

export default function CTA() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-900/40 via-ink-800 to-ink-900 px-6 py-16 text-center sm:px-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-brand-700/20 blur-3xl" />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to build something great?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-300">
              Tell us about your project and we&apos;ll get back to you within
              one business day with ideas and a clear quote.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                Get a free quote <ArrowRight size={18} />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="btn-ghost w-full sm:w-auto"
              >
                Email us directly
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
