"use client";

import { useState } from "react";
import MusicBanner from "../components/MusicBanner.jsx";

export default function Home() {
  const tracks = [
    { title: "Groove", src: "/audio/groove.mp3" },
    { title: "Vibe", src: "/audio/vibe.mp3" },
    { title: "Oink", src: "/audio/oink.mp3" },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const handlePlay = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="hero">
      <img src="/images/drift.jpg" alt="Background" className="hero-img" />

      <div className="overlay">
        <h1>Singer Page</h1>

        {tracks.map((track, index) => (
          <MusicBanner
            key={index}
            title={track.title}
            audioSrc={track.src}
            isActive={activeIndex === index}
            onPlay={() => handlePlay(index)}
          />
        ))}
      </div>
    </div>
  );
} // 👈 THIS was missing