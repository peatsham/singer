"use client";

import { useRef, useState } from "react";
import styles from "./MusicBanner.module.css";

export default function MusicBanner({ title, audioSrc }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (audio.paused) {
        await audio.play();
        setPlaying(true);
      } else {
        audio.pause();
        setPlaying(false);
      }
    } catch (err) {
      console.error("Playback failed:", err);
    }
  };

  return (
    <div className={styles.banner}>
      <h2 className={styles.title}>{title}</h2>

      <button className={styles.button} onClick={togglePlay}>
        {playing ? "Pause Music" : "Play Music"}
      </button>

      <audio ref={audioRef} src={audioSrc} preload="auto" />
    </div>
  );
}
