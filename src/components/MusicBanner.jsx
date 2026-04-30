"use client";

import { useRef, useEffect } from "react";

export default function MusicBanner({
  title,
  audioSrc,
  isActive,
  onPlay,
}) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;

    if (isActive) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [isActive]);

  return (
    <div className="music-banner">
      <p>{title}</p>

      <audio
        ref={audioRef}
        src={audioSrc}
        controls
        onPlay={onPlay}   // 👈 THIS is the key fix
      />
    </div>
  );
}