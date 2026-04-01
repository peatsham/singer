import Header from "@/components/Header";
import MusicBanner from "@/components/MusicBanner";

export default function Home() {
  return (
    <>
      <MusicBanner 
        title="Welcome to Singer" 
        audioSrc="/audio/groove.mp3" 
      />

      <MusicBanner 
        title="Acoustic Session" 
        audioSrc="/audio/vibe.mp3" 
      />

      <MusicBanner 
        title="Live Performance" 
        audioSrc="/audio/oink.mp3" 
      />
    </>
  );
}

