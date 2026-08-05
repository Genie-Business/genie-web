import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getBlogPosts } from "@/lib/server/store";
import { formatDate } from "@/lib/utils";

export async function BlogPreview() {
  const posts = (await getBlogPosts()).slice(0, 3);

  return (
    <section className="border-t border-slate-heading/8 bg-paper-raised py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="From the blog" title="Notes from building enterprise software in Africa." />
          <Reveal delay={0.1}>
            <Link
              href="/blog"
              className="hidden shrink-0 items-center gap-1.5 text-[14.5px] font-semibold text-teal-600 hover:text-teal-700 md:flex"
            >
              Read the blog <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.1}>
              <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col">
                <div className="text-[12px] font-bold uppercase tracking-wide text-teal-600">{post.category}</div>
                <h3 className="mt-3 font-display text-[19px] font-bold leading-snug text-slate-heading transition-colors group-hover:text-teal-700">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-slate">{post.excerpt}</p>
                <div className="mt-5 flex items-center gap-2 text-[13px] text-slate/70">
                  <span>{formatDate(post.date)}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.readingMinutes} min read</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
