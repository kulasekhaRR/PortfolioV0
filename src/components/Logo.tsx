import Link from "next/link";
import { site } from "@config/site";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-2.5 ${className}`}
      aria-label={`${site.name} home`}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 text-sm font-black text-white shadow-lg shadow-brand-600/30 transition group-hover:scale-105">
        {site.shortName.slice(0, 2)}
      </span>
      <span className="text-lg font-bold tracking-tight text-neutral-900">
        {site.name}
      </span>
    </Link>
  );
}
