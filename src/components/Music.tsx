import { MusicPlayer } from "./MusicPlayer.tsx";
import { SectionHeading } from "./SectionHeading.tsx";

export function Music() {
  return (
    <section id="music" className="section music-band" aria-labelledby="music-title">
      <div className="mx-auto w-[min(1120px,calc(100%-2.5rem))]">
        <SectionHeading
          index="02"
          id="music-title"
          title="Music"
          lede="Crazy and Walkin' After Midnight."
        />
        <MusicPlayer />
      </div>
    </section>
  );
}
