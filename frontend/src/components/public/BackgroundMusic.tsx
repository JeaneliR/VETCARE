import { useEffect, useRef, useState } from "react";
import { Music2, Play, Pause, SkipBack, SkipForward } from "lucide-react";

const tracks = [
  { title: "Pista 1", src: "/music/pista1.mp3" },
  { title: "Pista 2", src: "/music/pista2.mp3" },
  { title: "Pista 3", src: "/music/pista3.mp3" },
];

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = tracks[trackIndex].src;

    if (playing) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, [trackIndex, playing]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }

  function changeTrack(direction: number) {
    setTrackIndex((current) =>
      (current + direction + tracks.length) % tracks.length
    );
    setPlaying(true);
  }

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex items-center gap-3 rounded-full border border-brand-100 bg-white/95 px-3 py-2 shadow-xl backdrop-blur-md">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-brand-700">
        <Music2 className="h-4 w-4" />
      </span>

      <span className="hidden max-w-28 truncate text-xs font-bold text-slate-700 sm:block">
        {tracks[trackIndex].title}
      </span>

      <button
        aria-label="Pista anterior"
        title="Pista anterior"
        onClick={() => changeTrack(-1)}
        className="rounded-full p-2 text-slate-600 transition hover:bg-brand-50 hover:text-brand-700"
      >
        <SkipBack className="h-4 w-4" />
      </button>

      <button
        aria-label={playing ? "Pausar música" : "Reproducir música"}
        title={playing ? "Pausar" : "Reproducir"}
        onClick={togglePlay}
        className="rounded-full bg-brand-600 p-2 text-white transition hover:bg-brand-700"
      >
        {playing ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="h-4 w-4" />
        )}
      </button>

      <button
        aria-label="Siguiente pista"
        title="Siguiente pista"
        onClick={() => changeTrack(1)}
        className="rounded-full p-2 text-slate-600 transition hover:bg-brand-50 hover:text-brand-700"
      >
        <SkipForward className="h-4 w-4" />
      </button>

      <audio
        ref={audioRef}
        onEnded={() => changeTrack(1)}
      />
    </div>
  );
}