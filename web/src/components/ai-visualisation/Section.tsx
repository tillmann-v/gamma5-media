import type { ReactNode } from "react";

import styles from "./Section.module.css";

type SectionProps = {
  id?: string;
  index: string;
  label: string;
  kicker?: string;
  title: string;
  // The grey second half of the heading.
  muted: string;
  // Puts the grey half on its own line.
  stack?: boolean;
  intro?: string;
  children: ReactNode;
};

// Shared frame for sections 01-04: index label in the left column (as in About), heading and content on the right.
export function Section({ id, index, label, kicker, title, muted, stack, intro, children }: SectionProps) {
  const titleId = `section-${index}-title`;

  return (
    <section id={id} className={styles.section} aria-labelledby={titleId}>
      <div className={`container ${styles.grid}`}>
        <span className={`eyebrow ${styles.label}`}>
          {index} / {label}
        </span>
        <div className={styles.copy}>
          <div className={styles.head}>
            <div className={styles.headText}>
              {kicker && <p className={styles.kicker}>{kicker}</p>}
              <h2 id={titleId} className={styles.title}>
                {title} <span className={`${styles.muted} ${stack ? styles.stack : ""}`}>{muted}</span>
              </h2>
            </div>
            {intro && <p className={styles.intro}>{intro}</p>}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
