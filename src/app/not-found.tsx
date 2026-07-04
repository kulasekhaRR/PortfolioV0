import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="text-7xl font-black gradient-text">404</p>
        <h1 className="mt-4 text-2xl font-bold text-neutral-900">Page not found</h1>
        <p className="mt-3 max-w-md text-neutral-400">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link href="/" className="btn-primary mt-8">
          <Home size={18} /> Back home
        </Link>
      </div>
    </section>
  );
}
