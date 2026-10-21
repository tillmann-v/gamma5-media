import { PlayIcon } from "@/components/icons";

import { BlueprintIcon, CameraIcon, ImageIcon, MapIcon, MaterialsIcon, ModelIcon, ShareIcon, TargetIcon } from "./icons";
import { Section } from "./Section";
import styles from "./Process.module.css";

const needs = [
  { label: "Architectural drawings or floor plans", Icon: BlueprintIcon },
  { label: "Master plan, if available", Icon: MapIcon },
  { label: "Existing renders or visual references", Icon: ImageIcon },
  { label: "Furniture layouts and material references", Icon: MaterialsIcon },
  { label: "3D model, if available (optional)", Icon: ModelIcon },
];

const deliverables = [
  { label: "High-quality property visuals", Icon: ImageIcon },
  { label: "Additional camera angles", Icon: CameraIcon },
  { label: "Short animated property videos", Icon: PlayIcon },
  { label: "Custom shots for your marketing goals", Icon: TargetIcon },
  { label: "Content for websites, presentations and social media", Icon: ShareIcon },
];

const cards = [
  {
    key: "needs",
    kicker: "FROM YOUR TEAM",
    title: "What We Need",
    items: needs,
    note: "You don’t need to have everything ready. Send us what you already have, and we’ll suggest the best approach.",
  },
  {
    key: "deliverables",
    kicker: "FROM OUR TEAM",
    title: "What You Get",
    items: deliverables,
    note: "Scope and deliverables depend on the project and available source materials.",
  },
];

export function Process() {
  return (
    <Section index="03" label="THE PROCESS" kicker="A CLEAR STARTING POINT" title="What We Need." muted="What You Get." stack>
      <div className={styles.cards}>
        {cards.map((card) => (
          <article key={card.key} className={`${styles.card} ${card.key === "deliverables" ? styles.accent : ""}`}>
            <p className={styles.cardKicker}>{card.kicker}</p>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <ul className={styles.list}>
              {card.items.map(({ label, Icon }) => (
                <li key={label} className={styles.item}>
                  <Icon size={20} className={styles.itemIcon} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
            <p className={styles.note}>{card.note}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
