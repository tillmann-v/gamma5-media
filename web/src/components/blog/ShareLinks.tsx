"use client";

import { useState } from "react";

import { newTab } from "@/lib/site";

import styles from "./ShareLinks.module.css";

export function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const links = [
    { label: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(title)}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The clipboard can be blocked; the address bar still has the link.
    }
  }

  return (
    <div className={styles.share}>
      <span className={styles.label}>Share</span>
      {links.map((link) => (
        <a key={link.label} href={link.href} className={styles.item} {...newTab}>
          {link.label}
        </a>
      ))}
      <button type="button" className={styles.item} onClick={copy} aria-live="polite">
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
