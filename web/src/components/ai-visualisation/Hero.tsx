import Image from "next/image";

import { ArrowRightIcon } from "@/components/icons";

import styles from "./Hero.module.css";

const MEDIA = "/media/ai-visualisation";

const benefits = ["Ready in up to 10 days*", "More affordable than traditional architectural studios", "Made for social media and marketing"];

const stages = [
  { number: "1", label: "YOUR STARTING POINT", title: "Master plan", detail: "Share your master plan, floor plans or project references.", kind: "plan" },
  { number: "2", label: "OUR PRODUCTION", title: "Existing 3D model", detail: "We refine the scenes and 3D elements already in your file.", kind: "model" },
  { number: "3", label: "YOUR FINAL CONTENT", title: "Renders + motion", detail: "We finish the renders, then add AI-assisted motion for short property films.", kind: "final" },
] as const;

const videos = {
  model: { src: `${MEDIA}/hero-stage-model.mp4`, poster: `${MEDIA}/existing-3d-model.jpg` },
  final: { src: `${MEDIA}/hero-stage-final.mp4`, poster: `${MEDIA}/render-motion-apartment.jpg` },
};

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="ai-visualisation-title">
      <div className="container">
        <div className={styles.copy}>
          <span className="eyebrow">AI + 3D VISUAL PRODUCTION</span>
          <h1 id="ai-visualisation-title" className={styles.title}>
            From Master Plan to <span className={styles.muted}>Marketing-Ready Visuals</span>
          </h1>
          <div className={styles.bottom}>
            <div className={styles.lead}>
              <p>We turn your master plan and existing 3D model into polished property visuals and short videos for sales and marketing.</p>
              <a href="#contact" className="btn btn-red">
                Discuss your project
                <ArrowRightIcon />
              </a>
            </div>
            <ul className={styles.benefits} aria-label="Key benefits">
              {benefits.map((benefit) => (
                <li key={benefit} className={styles.benefit}>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ol className={styles.journey} aria-label="Three steps from master plan to finished property visuals">
          {stages.map((stage) => (
            <li key={stage.number} className={styles.stage}>
              <div className={styles.media}>
                {stage.kind === "plan" ? (
                  <Image
                    src={`${MEDIA}/master-plan-apartment-white-clean.png`}
                    alt="Apartment master plan and floor plan"
                    fill
                    sizes="(min-width: 1240px) 390px, (min-width: 900px) 33vw, 100vw"
                    className={styles.image}
                    loading="eager"
                  />
                ) : (
                  <video
                    className={styles.image}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={videos[stage.kind].poster}
                    aria-hidden="true"
                    tabIndex={-1}
                  >
                    <source src={videos[stage.kind].src} type="video/mp4" />
                  </video>
                )}
                <span className={styles.number} aria-hidden="true">
                  {stage.number}
                </span>
                {stage.kind === "final" && <span className={styles.tag}>AI-ASSISTED MOTION</span>}
              </div>
              <div className={styles.stageCopy}>
                <p className={styles.stageLabel}>{stage.label}</p>
                <h2 className={styles.stageTitle}>{stage.title}</h2>
                <p className={styles.stageDetail}>{stage.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className={styles.footnote}>
          *Typical timeline depends on project scope and the 3D files provided. We work with your existing model and selected 3D elements; we don’t
          create a full architectural model from scratch.
        </p>
      </div>
    </section>
  );
}
