import { Section } from "./Section";
import styles from "./Approach.module.css";

const steps = [
  {
    title: "We review your project",
    text: "Send plans, existing renders, a 3D model, or reference images. We’ll agree which spaces and features matter most.",
  },
  {
    title: "We create the shots",
    text: "Using your existing 3D file, we adjust camera angles, lighting, and selected 3D elements. We don’t model the whole building from scratch.",
  },
  {
    title: "We finish for marketing",
    text: "Where it fits, we add AI-assisted motion, then prepare polished images and short videos for your channels.",
  },
];

export function Approach() {
  return (
    <Section
      id="process"
      index="02"
      label="OUR APPROACH"
      kicker="HOW IT WORKS"
      title="From project files"
      muted="to marketing content."
      stack
      intro="We build on the finished 3D model you provide. We fine-tune scenes and selected elements, then use AI where it helps create more views or add motion."
    >
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.number} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepText}>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
