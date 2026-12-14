import Link from "next/link";

import { PostGrid } from "@/components/blog/PostGrid";
import { ArrowRightIcon } from "@/components/icons";
import type { PostCardData } from "@/sanity/types";

import styles from "./Blog.module.css";

export function Blog({ title, posts }: { title?: string | null; posts: PostCardData[] }) {
  return (
    <section id="blog" className={styles.blog} aria-labelledby="blog-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="blog-title" className={`section-title ${styles.title}`}>
          {title || "Latest from our blog"}
        </h2>
        <PostGrid posts={posts} />
        <Link href="/blog" className={`btn btn-outline ${styles.all}`}>
          View all posts
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}
