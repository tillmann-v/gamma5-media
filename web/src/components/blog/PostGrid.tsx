import Link from "next/link";

import { SanityImage } from "@/components/SanityImage";
import { ArrowRightIcon } from "@/components/icons";
import type { PostCardData } from "@/sanity/types";

import { postHref } from "./format";
import styles from "./PostGrid.module.css";

export function PostGrid({ posts, headingLevel: Heading = "h3" }: { posts: PostCardData[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className={styles.grid}>
      {posts.map((post) => (
        <li key={post._id}>
          <Link href={postHref(post.slug)} className={styles.card}>
            <div className={styles.image}>
              <SanityImage image={post.cover} sizes="(min-width: 1100px) 290px, (min-width: 640px) 50vw, 100vw" />
            </div>
            <div className={styles.text}>
              <span className={styles.category}>{post.category}</span>
              <Heading className={styles.title}>{post.title}</Heading>
              <span className={styles.more}>
                <span className={styles.moreLabel}>{post.linkLabel || "Read more"}</span>
                <ArrowRightIcon size={16} />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
