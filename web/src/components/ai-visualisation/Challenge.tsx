import { CameraIcon, ImageIcon, TargetIcon } from "./icons";
import { Section } from "./Section";
import styles from "./Challenge.module.css";

const points = [
  { Icon: ImageIcon, text: "Your architectural studio delivers a set of renders. But your marketing team needs more." },
  { Icon: CameraIcon, text: "More angles. Different views. Short videos. Content for your website, social media and advertising." },
  {
    Icon: TargetIcon,
    text: "Traditional 3D production can take time and require extra budget. And AI animation without proper control can change important architectural details.",
  },
];

export function Challenge() {
  return (
    <Section index="01" label="THE CHALLENGE" title="A Few Renders Are" muted="Not Always Enough">
      <ul className={styles.points}>
        {points.map(({ Icon, text }) => (
          <li key={text} className={styles.point}>
            <span className={styles.icon}>
              <Icon size={22} />
            </span>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <p className={styles.last}>That’s where our approach comes in.</p>
    </Section>
  );
}
