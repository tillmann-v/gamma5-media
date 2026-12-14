import { stegaClean } from "next-sanity";
import Link from "next/link";

import { SanityImage } from "@/components/SanityImage";
import { ChevronLeftIcon } from "@/components/icons";
import { absoluteUrl } from "@/lib/structured-data";
import type { Post, PostCardData } from "@/sanity/types";

import { PostBody } from "./PostBody";
import { PostGrid } from "./PostGrid";
import { ShareLinks } from "./ShareLinks";
import { formatDate, postHref, readingMinutes } from "./format";
import styles from "./PostArticle.module.css";

export function PostArticle({ post, related }: { post: Post; related: PostCardData[] }) {
  // The table of contents lists the "Heading" blocks of the text.
  const headings = (post.body ?? []).flatMap((block) =>
    block._type === "block" && stegaClean(block.style) === "h2"
      ? [{ id: block._key, text: stegaClean(block.children?.map((child) => child.text).join("") ?? "") }]
      : [],
  );

  return (
    <div className="container">
      <Link href="/blog" className={styles.back}>
        <ChevronLeftIcon size={16} />
        All posts
      </Link>

      <article>
        <header className={styles.header}>
          <span className="eyebrow">{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
          <p className={styles.meta}>
            <span>By {post.author || "the GAMMA5 team"}</span>
            {post.publishedAt && <time dateTime={stegaClean(post.publishedAt)}>{formatDate(post.publishedAt)}</time>}
            <span>{readingMinutes(post.characters)} min read</span>
          </p>
          <ShareLinks url={absoluteUrl(postHref(post.slug))} title={stegaClean(post.title) ?? ""} />
        </header>

        <div className={styles.cover}>
          <SanityImage image={post.cover} sizes="(min-width: 1280px) 1200px, 100vw" priority />
        </div>

        <div className={styles.content}>
          {headings.length > 1 && (
            <nav className={styles.toc} aria-label="Table of contents">
              <span className={styles.tocTitle}>Table of contents</span>
              <ol>
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`}>{heading.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {post.body && (
            <div className={styles.main}>
              <PostBody body={post.body} />
            </div>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className={styles.related} aria-labelledby="related-title">
          <h2 id="related-title" className={styles.relatedTitle}>
            Keep reading
          </h2>
          <PostGrid posts={related} />
        </section>
      )}
    </div>
  );
}
