import { PortableText, stegaClean, type PortableTextComponents } from "next-sanity";
import { Image } from "next-sanity/image";
import Link from "next/link";

import { FaqList } from "@/components/home/FaqList";
import { newTab } from "@/lib/site";
import { youtubeEmbedSrc, youtubeId } from "@/lib/youtube";
import { urlFor } from "@/sanity/image";
import type { Post } from "@/sanity/types";

import styles from "./PostBody.module.css";

const isExternal = (href: string) => /^https?:\/\//.test(href) && !href.startsWith("https://gamma5media.com");

const components: PortableTextComponents = {
  block: {
    // The ids are the targets of the table of contents.
    h2: ({ children, value }) => (
      <h2 id={value._key} className={styles.h2}>
        {children}
      </h2>
    ),
    h3: ({ children }) => <h3 className={styles.h3}>{children}</h3>,
    normal: ({ children }) => <p className={styles.p}>{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className={styles.list}>{children}</ul>,
    number: ({ children }) => <ol className={styles.list}>{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = stegaClean(value?.href) as string | undefined;
      if (!href) return <>{children}</>;
      return (
        <a href={href} className={styles.link} {...(isExternal(href) ? newTab : {})}>
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._id) return null;
      const size = value.asset.metadata?.dimensions;
      const isPortrait = Boolean(size?.width && size?.height && size.height > size.width);
      return (
        <figure className={isPortrait ? `${styles.figure} ${styles.figurePortrait}` : styles.figure}>
          <Image
            src={urlFor(value.asset._id).url()}
            alt={value.alt ?? ""}
            width={size?.width || 1600}
            height={size?.height || 900}
            sizes={isPortrait ? "(min-width: 640px) 460px, 100vw" : "(min-width: 900px) 760px, 100vw"}
            placeholder={value.asset.metadata?.lqip ? "blur" : "empty"}
            blurDataURL={value.asset.metadata?.lqip ?? undefined}
            className={styles.image}
          />
          {value.caption && <figcaption className={styles.caption}>{value.caption}</figcaption>}
        </figure>
      );
    },
    youtube: ({ value }) => {
      const id = youtubeId(stegaClean(value?.url));
      if (!id) return null;
      return (
        <figure className={styles.figure}>
          <iframe
            className={styles.video}
            src={youtubeEmbedSrc(id, false)}
            title={stegaClean(value.caption) || "YouTube video"}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
          {value.caption && <figcaption className={styles.caption}>{value.caption}</figcaption>}
        </figure>
      );
    },
    quote: ({ value }) =>
      value?.text ? (
        <figure className={styles.quote}>
          <blockquote className={styles.quoteText}>“{value.text}”</blockquote>
          {(value.author || value.role) && (
            <figcaption className={styles.caption}>{[value.author, value.role].filter(Boolean).join(", ")}</figcaption>
          )}
        </figure>
      ) : null,
    callout: ({ value }) => {
      const href = stegaClean(value?.href) as string | undefined;
      return value?.text ? (
        <aside className={styles.callout}>
          <p>{value.text}</p>
          {href && value.linkLabel && (
            <Link href={href} className="btn btn-red" {...(isExternal(href) ? newTab : {})}>
              {value.linkLabel}
            </Link>
          )}
        </aside>
      ) : null;
    },
    table: ({ value }) => {
      const rows = (value?.rows ?? []) as Array<{ _key?: string; cells?: string[] }>;
      if (rows.length === 0) return null;
      const [header, ...bodyRows] = rows;
      return (
        <figure className={styles.tableFigure}>
          <span className={styles.tableHint} aria-hidden="true">
            Swipe to scroll →
          </span>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              {header?.cells?.length ? (
                <thead>
                  <tr>
                    {header.cells.map((cell, i) => (
                      <th key={i} scope="col">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
              ) : null}
              {bodyRows.length > 0 ? (
                <tbody>
                  {bodyRows.map((row, rIdx) => (
                    <tr key={row._key ?? rIdx}>
                      {(row.cells ?? []).map((cell, cIdx) => (
                        <td key={cIdx}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ) : null}
            </table>
          </div>
          {value?.caption && <figcaption className={styles.caption}>{value.caption}</figcaption>}
        </figure>
      );
    },
    faq: ({ value }) => {
      const items = (value?.items ?? []) as Array<{ _key: string; question?: string; answer?: string }>;
      if (items.length === 0) return null;
      return (
        <div className={styles.faqWrap}>
          <FaqList items={items} />
        </div>
      );
    },
  },
};

export function PostBody({ body }: { body: NonNullable<Post["body"]> }) {
  return (
    <div className={styles.body}>
      <PortableText value={body} components={components} />
    </div>
  );
}
