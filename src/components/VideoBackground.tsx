import { useState } from "react";
import { BlackHole } from "./BlackHole";
import videoUrl from "../assets/black-hole.mp4";

export function VideoBackground({ flipped = false }: { flipped?: boolean }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <div className={`absolute inset-0 ${flipped ? "scale-y-[-1]" : ""}`}>
        {!playing && <BlackHole />}
        <video
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          onLoadedData={({ currentTarget }) => {
            currentTarget.muted = true;
            void currentTarget.play().catch(() => setPlaying(false));
          }}
          onPlaying={() => setPlaying(true)}
          onError={() => setPlaying(false)}
          className={`absolute left-1/2 top-1/2 h-full w-full min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover ${playing ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <div className={`absolute inset-0 ${flipped ? "bg-black/60" : "bg-black/20"}`} />
      <div className={`absolute inset-x-0 h-48 from-bg to-transparent ${
        flipped ? "top-0 bg-gradient-to-b" : "bottom-0 bg-gradient-to-t"
      }`} />
    </div>
  );
}
