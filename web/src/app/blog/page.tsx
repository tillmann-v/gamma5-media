import type { Metadata } from "next";

import { PostGrid } from "@/components/blog/PostGrid";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { PageTransition } from "@/components/site/PageTransition";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList } from "@/lib/structured-data";
import { sanityFetch } from "@/sanity/live";
import { POSTS_QUERY } from "@/sanity/queries";

import styles from "./page.module.css";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Notes on video production, commercials, YouTube and short-form content from the GAMMA5 team in Cyprus.",
  path: "/blog",
});

export default async function BlogPage() {
  const { data: posts } = await sanityFetch({ query: POSTS_QUERY });

  return (
    <PageTransition>
      <main>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            ...breadcrumbList([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]),
          }}
        />
        <section className={styles.page} aria-labelledby="blog-title">
          <div className={`container ${styles.inner}`}>
            <header className={styles.header}>
              <span className="eyebrow">Blog</span>
              <h1 id="blog-title" className={styles.title}>
                From our blog
              </h1>
            </header>
            {posts.length ? <PostGrid posts={posts} headingLevel="h2" /> : <p className={styles.empty}>No posts yet.</p>}
          </div>
        </section>
        <CtaBand title="Have a project in mind?" />
      </main>
    </PageTransition>
  );
}
