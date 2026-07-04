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
    <section className="relative overflow-hidden border-b border-neutral-200 bg-neutral-50">
      <div className="container-x py-16 text-center sm:py-20">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="heading mx-auto mt-4 max-w-3xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-500">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
