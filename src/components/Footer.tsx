import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Instagram } from "lucide-react";
import { site, services } from "@config/site";
import Logo from "./Logo";

const socialIcons = [
  { key: "linkedin", Icon: Linkedin, label: "LinkedIn" },
  { key: "github", Icon: Github, label: "GitHub" },
  { key: "twitter", Icon: Twitter, label: "X / Twitter" },
  { key: "instagram", Icon: Instagram, label: "Instagram" },
] as const;

export default function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-white/10 bg-ink-900/50">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-slate-400">{site.description}</p>
          <div className="flex gap-3">
            {socialIcons.map(({ key, Icon, label }) => {
              const href = site.social[key as keyof typeof site.social];
              if (!href || href === "#") return null;
              return (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-brand-500/50 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Services
          </h3>
          <ul className="space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-slate-400 transition hover:text-brand-300"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Company
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="text-slate-400 transition hover:text-brand-300">
                About us
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-slate-400 transition hover:text-brand-300">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-slate-400 transition hover:text-brand-300">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="text-slate-400 transition hover:text-brand-300">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
            Get in touch
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 text-slate-400 transition hover:text-brand-300"
              >
                <Mail size={16} className="shrink-0 text-brand-400" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-2.5 text-slate-400 transition hover:text-brand-300"
              >
                <Phone size={16} className="shrink-0 text-brand-400" />
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-slate-400">
              <MapPin size={16} className="shrink-0 text-brand-400" />
              {site.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-slate-500 sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
