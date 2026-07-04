import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { site, websiteTypes } from "@config/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
      </div>

      <div className="container-x pb-16 pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow animate-fade-up">
            <Sparkles size={14} /> Digital studio for modern brands
          </span>

          <h1 className="mt-6 animate-fade-up text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl">
            We build <span className="gradient-text">websites &amp; apps</span>{" "}
            that grow your business
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg text-slate-300"
            style={{ animationDelay: "80ms" }}
          >
            {site.name} designs and develops fast, beautiful, responsive digital
            products — from landing pages to full web apps — with SEO, hosting
            and ongoing support baked in.
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "160ms" }}
          >
            <Link href="/contact" className="btn-primary w-full sm:w-auto">
              Start your project <ArrowRight size={18} />
            </Link>
            <Link href="/services" className="btn-ghost w-full sm:w-auto">
              Explore services
            </Link>
          </div>
        </div>

        {/* scrolling website types marquee */}
        <div
          className="mt-16 animate-fade-up"
          style={{ animationDelay: "240ms" }}
        >
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
            We build every kind of website &amp; app
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {websiteTypes.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* stats */}
        <div
          className="mx-auto mt-16 grid max-w-4xl animate-fade-up grid-cols-2 gap-4 sm:grid-cols-4"
          style={{ animationDelay: "320ms" }}
        >
          {site.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center"
            >
              <div className="text-2xl font-bold text-white sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
