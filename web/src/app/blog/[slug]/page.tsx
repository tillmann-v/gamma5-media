import type { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { notFound } from "next/navigation";

import { PostArticle } from "@/components/blog/PostArticle";
import { postHref } from "@/components/blog/format";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { pageMetadata, shareImage } from "@/lib/metadata";
import { absoluteUrl, breadcrumbList, organizationId } from "@/lib/structured-data";
import { client } from "@/sanity/client";
import { sanityFetch } from "@/sanity/live";
import { POST_QUERY, POST_SLUGS_QUERY, POSTS_QUERY } from "@/sanity/queries";

import styles from "./page.module.css";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await client.withConfig({ useCdn: false }).fetch(POST_SLUGS_QUERY, {}, { perspective: "published" });
  return slugs.filter((slug): slug is string => Boolean(slug)).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: post } = await sanityFetch({ query: POST_QUERY, params: { slug }, stega: false });
  if (!post) notFound();

  return pageMetadata({
    title: post.title ?? "Blog",
    description: post.excerpt,
    path: postHref(post.slug),
    // The post's own share image, otherwise its cover.
    image: post.shareImage ?? post.cover,
    type: "article",
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const [{ data: post }, { data: posts }] = await Promise.all([
    sanityFetch({ query: POST_QUERY, params: { slug } }),
    sanityFetch({ query: POSTS_QUERY }),
  ]);
  if (!post) notFound();

  const clean = stegaClean(post);
  const path = postHref(clean.slug);

  const faqEntities = ((clean.body ?? []) as Array<{ _type?: string; items?: Array<{ question?: string; answer?: string }> }>)
    .filter((block) => block._type === "faq" && Array.isArray(block.items))
    .flatMap((block) => block.items ?? [])
    .filter((item) => item.question && item.answer)
    .map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    }));

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      headline: clean.title,
      description: clean.excerpt ?? undefined,
      image: shareImage(clean.shareImage ?? clean.cover).url,
      datePublished: clean.publishedAt ?? undefined,
      dateModified: clean._updatedAt,
      url: absoluteUrl(path),
      author: clean.author
        ? {
            "@type": "Person",
            name: clean.author,
            ...((clean as { authorRole?: string | null }).authorRole
              ? { jobTitle: (clean as { authorRole?: string | null }).authorRole }
              : {}),
          }
        : { "@id": organizationId },
      publisher: { "@id": organizationId },
    },
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: clean.title ?? "Post", path },
    ]),
  ];

  if (faqEntities.length > 0) {
    graph.push({ "@type": "FAQPage", mainEntity: faqEntities });
  }

  return (
    <PageTransition>
      <main className={styles.page}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": graph,
          }}
        />
        <PostArticle post={post} related={posts.filter((item) => item._id !== post._id).slice(0, 4)} />
        <CtaBand title="Have a project in mind?" />
      </main>
    </PageTransition>
  );
}
