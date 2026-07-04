import Reveal from "./Reveal";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-brand-50/70 to-transparent" />
      <div className="container-x py-16 text-center sm:py-20">
        {eyebrow && (
          <Reveal>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
        )}
        <Reveal delay={80}>
          <h1 className="heading mx-auto mt-4 max-w-3xl">{title}</h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={160}>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-500">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
