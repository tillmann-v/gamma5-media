"use client";

import Image from "next/image";
import { useState } from "react";

import { PlayIcon } from "@/components/icons";
import { youtubeEmbedSrc } from "@/lib/youtube";

// Same frame and play button as the case pages.
import styles from "@/components/case/CaseVideo.module.css";

type ExampleVideoProps = { videoId: string; title: string; poster: string };

// The YouTube player loads only after a click, so the page ships no third-party scripts up front.
export function ExampleVideo({ videoId, title, poster }: ExampleVideoProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={styles.frame}>
      {playing ? (
        <iframe
          className={styles.video}
          src={youtubeEmbedSrc(videoId)}
          title={title}
          allow="accelerator; autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          <Image src={poster} alt="" fill sizes="(min-width: 1240px) 860px, 100vw" style={{ objectFit: "cover" }} />
          <button type="button" className={styles.play} onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
            <span className={styles.playIcon}>
              <PlayIcon size={26} />
            </span>
            <span className={styles.playLabel}>Watch the film</span>
          </button>
        </>
      )}
    </div>
  );
}
