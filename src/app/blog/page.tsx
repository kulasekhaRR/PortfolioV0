import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { blogPosts, site } from "@config/site";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: `Insights on web development, design, performance and how we work — from the ${site.name} team.`,
};

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Ideas, guides & how we work"
        subtitle="Practical thoughts on building fast websites, growing online, and the way we approach every project."
      />

      <section className="section">
        <div className="container-x">
          {posts.length === 0 ? (
            <p className="text-center text-neutral-500">
              Posts are coming soon — check back shortly.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, i) => (
                <Reveal key={post.slug} delay={Math.min(i, 5) * 70}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="card group flex h-full flex-col"
                  >
                    <div className="flex items-center gap-3 text-xs text-neutral-500">
                      <span className="rounded-full bg-brand-50 px-3 py-1 font-semibold text-brand-700">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={13} />
                        {formatDate(post.date)}
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-neutral-900 transition group-hover:text-brand-700">
                      {post.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-neutral-500">
                      {post.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                      Read more
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
