import { ArrowUpRightIcon } from "@/components/icons";
import { contactLinks, newTab } from "@/lib/site";
import type { Settings } from "@/sanity/types";

import { BriefForm } from "./BriefForm";
import styles from "./Contact.module.css";

// Only the copy is needed, so other pages can reuse the section with their own title and lede.
type ContactProps = { contact: { title?: string | null; lede?: string | null }; settings: Settings | null };

export function Contact({ contact, settings }: ContactProps) {
  const cards = contactLinks(settings);

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <span className="eyebrow">Contact us</span>
          <h2 id="contact-title" className="section-title">
            {contact.title}
          </h2>
          {contact.lede && <p className={styles.lede}>{contact.lede}</p>}
          {cards.length > 0 && (
            <ul className={styles.cards}>
              {cards.map((card) => (
                <li key={card.key} className={card.key === "email" ? styles.wideCard : undefined}>
                  <a href={card.href} className={styles.card} {...newTab}>
                    <span className={styles.cardText}>
                      <span className={styles.cardLabel}>{card.label}</span>
                      <span className={styles.cardValue}>{card.value}</span>
                    </span>
                    <ArrowUpRightIcon className={styles.cardArrow} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.panel}>
          <BriefForm />
        </div>
      </div>
    </section>
  );
}
