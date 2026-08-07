import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { getBlogPosts, getBlogPost } from "@/lib/server/store";
import { formatDate } from "@/lib/utils";
import { SITE } from "@/lib/constants";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: "article", publishedTime: post.date },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const allPosts = await getBlogPosts();
  const otherPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author, jobTitle: post.authorRole },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: `${SITE.url}/logo/logo-horizontal.png` } },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
  };

  return (
    <article className="bg-paper pt-[calc(var(--header-height)+48px)] pb-28">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Container className="max-w-3xl">
        <Reveal>
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-teal-600 hover:text-teal-700">
            <ArrowLeft className="size-4" /> Back to blog
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-6 text-[13px] font-bold uppercase tracking-wide text-teal-600">{post.category}</div>
          <h1 className="mt-3 text-balance font-display text-[clamp(1.8rem,4vw,2.7rem)] font-bold leading-[1.1] text-slate-heading">
            {post.title}
          </h1>
          <div className="mt-5 flex items-center gap-3 text-[14px] text-slate">
            <span className="font-semibold text-slate-heading">{post.author}</span>
            <span>&middot;</span>
            <span>{post.authorRole}</span>
            <span>&middot;</span>
            <span>{formatDate(post.date)}</span>
            <span>&middot;</span>
            <span>{post.readingMinutes} min read</span>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-10 space-y-6">
          {post.content.map((paragraph, i) => (
            <p key={i} className="text-[17px] leading-relaxed text-slate-heading/85">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-16 rounded-xl2 border border-teal-200 bg-teal-50 p-8">
            <p className="font-display text-lg font-bold text-slate-heading">Want to talk through this on your own systems?</p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal-400 px-5 py-2.5 text-[14px] font-semibold text-ink"
            >
              Get in touch <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </Reveal>

        {otherPosts.length > 0 && (
          <div className="mt-16 border-t border-slate-heading/10 pt-10">
            <p className="text-[13px] font-bold uppercase tracking-wide text-slate-heading/50">Keep reading</p>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {otherPosts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
                  <h3 className="font-display text-[16px] font-bold leading-snug text-slate-heading group-hover:text-teal-700">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-slate">{formatDate(p.date)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </Container>
    </article>
  );
}
