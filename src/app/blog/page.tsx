import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getBlogPosts } from "@/lib/server/store";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on facilities management, solar, asset management and AI from the GenieApps team.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;

  return (
    <section className="bg-paper pt-[calc(var(--header-height)+56px)] pb-28">
      <Container>
        <Reveal>
          <div className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em] text-teal-600">
            <span className="h-px w-7 bg-teal-600" />
            Blog
          </div>
          <h1 className="mt-5 font-display text-[clamp(2rem,4.2vw,3rem)] font-bold leading-[1.08] text-slate-heading">
            Notes from building enterprise software in Africa.
          </h1>
        </Reveal>

        {featured && (
          <Reveal delay={0.1}>
            <Link
              href={`/blog/${featured.slug}`}
              className="group mt-14 grid gap-6 rounded-xl3 border border-slate-heading/8 bg-white p-8 shadow-card transition-shadow hover:shadow-card-hover md:grid-cols-[1fr_1.4fr] md:p-10"
            >
              <div className="flex aspect-[4/3] items-center justify-center rounded-xl2 bg-gradient-to-br from-teal-500 to-teal-700 text-white/80 md:aspect-auto">
                <span className="font-display text-sm font-bold uppercase tracking-widest">{featured.category}</span>
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-[12px] font-bold uppercase tracking-wide text-teal-600">Latest</div>
                <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-slate-heading transition-colors group-hover:text-teal-700">
                  {featured.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate">{featured.excerpt}</p>
                <div className="mt-5 text-[13px] text-slate/70">
                  {formatDate(featured.date)} &middot; {featured.readingMinutes} min read
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
                <div className="text-[12px] font-bold uppercase tracking-wide text-teal-600">{post.category}</div>
                <h3 className="mt-3 font-display text-[18px] font-bold leading-snug text-slate-heading transition-colors group-hover:text-teal-700">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-slate">{post.excerpt}</p>
                <div className="mt-5 text-[13px] text-slate/70">
                  {formatDate(post.date)} &middot; {post.readingMinutes} min read
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
