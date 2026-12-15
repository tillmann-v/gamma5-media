import { Image } from "next-sanity/image";
import { stegaClean } from "next-sanity";
import Link from "next/link";

import { SanityImage } from "@/components/SanityImage";
import { ChevronLeftIcon } from "@/components/icons";
import { absoluteUrl } from "@/lib/structured-data";
import { urlFor } from "@/sanity/image";
import type { Post, PostCardData } from "@/sanity/types";

import { PostBody } from "./PostBody";
import { PostGrid } from "./PostGrid";
import { ShareLinks } from "./ShareLinks";
import { TableOfContents } from "./TableOfContents";
import { formatDate, postHref, readingMinutes } from "./format";
import styles from "./PostArticle.module.css";

export function PostArticle({ post, related }: { post: Post; related: PostCardData[] }) {
  // The table of contents lists the "Heading" blocks of the text.
  const headings = (post.body ?? []).flatMap((block) =>
    block._type === "block" && stegaClean(block.style) === "h2"
      ? [{ id: block._key, text: stegaClean(block.children?.map((child) => child.text).join("") ?? "") }]
      : [],
  );
  const authorExtra = post as Post & {
    authorRole?: string | null;
    authorAvatar?: { asset?: { _id?: string | null } | null } | null;
  };
  const avatarId = authorExtra.authorAvatar?.asset?._id;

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
          <div className={styles.meta}>
            <div className={styles.author}>
              {avatarId && (
                <Image
                  src={urlFor(avatarId).width(160).height(160).fit("crop").url()}
                  alt={stegaClean(post.author) || "Author"}
                  width={44}
                  height={44}
                  className={styles.avatar}
                />
              )}
              <div className={styles.authorText}>
                <span className={styles.authorName}>{post.author || "The GAMMA5 team"}</span>
                {authorExtra.authorRole && <span className={styles.authorRole}>{authorExtra.authorRole}</span>}
              </div>
            </div>
            <div className={styles.metaDetails}>
              {post.publishedAt && <time dateTime={stegaClean(post.publishedAt)}>{formatDate(post.publishedAt)}</time>}
              {post.publishedAt && <span aria-hidden="true">·</span>}
              <span>{readingMinutes(post.characters)} min read</span>
            </div>
          </div>
          <ShareLinks url={absoluteUrl(postHref(post.slug))} title={stegaClean(post.title) ?? ""} />
        </header>

        <div className={styles.cover}>
          <SanityImage image={post.cover} sizes="(min-width: 1280px) 1200px, 100vw" priority />
        </div>

        <div className={styles.content}>
          {headings.length > 1 && <TableOfContents headings={headings} />}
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
