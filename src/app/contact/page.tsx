import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { site } from "@config/site";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} for a free quote on your website or app project.`,
};

const details = [
  {
    Icon: Mail,
    label: "Email us",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    Icon: Phone,
    label: "Call us",
    value: site.phone,
    href: site.phoneHref,
  },
  {
    Icon: MapPin,
    label: "Location",
    value: site.location,
  },
  {
    Icon: Clock,
    label: "Availability",
    value: site.availability,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something together"
        subtitle="Tell us about your project and we'll reply within one business day with ideas and a clear quote — no obligation."
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Info column */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-neutral-900">
              Get in touch
            </h2>
            <p className="mt-3 text-neutral-400">
              Prefer to reach out directly? Use any of the channels below — we&apos;re
              happy to hear from you.
            </p>

            <div className="mt-8 space-y-4">
              {details.map((d) => {
                const content = (
                  <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-4 transition hover:border-brand-300">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <d.Icon size={20} />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-neutral-500">
                        {d.label}
                      </div>
                      <div className="text-sm font-medium text-neutral-900">
                        {d.value}
                      </div>
                    </div>
                  </div>
                );
                return d.href ? (
                  <a key={d.label} href={d.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={d.label}>{content}</div>
                );
              })}
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
