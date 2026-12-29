
import { useEffect, useRef, useState } from "react";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";
import { tracks } from "./data.js";

export const MusicPlayer = () => {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);

  const track = tracks[currentTrack];

  // Initial autoplay
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.src = tracks[0].audio;
    audio.volume = 0.25;

    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  // Change audio when track changes
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.pause();
    audio.src = track.audio;
    audio.volume = 0.25;
    audio.load();

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrack]);

  // Play / Pause
  const togglePlay = async () => {
    const audio = audioRef.current;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  // Change track
  const changeTrack = (direction) => {
    setCurrentTrack((prev) =>
      (prev + direction + tracks.length) % tracks.length
    );
  };

  // Automatically play next track
  const handleEnded = () => {
    changeTrack(1);
  };

  return (
    <div className="fixed bottom-6 right-8 z-[100] flex flex-col items-center gap-3">

      <audio
        ref={audioRef}
        onEnded={handleEnded}
        preload="none"
      />

      {/* Music Player */}
      <div className="relative flex items-center justify-center">

        {/* Previous Track */}
        <button
          onClick={() => changeTrack(-1)}
          aria-label="Previous track"
          className="absolute -left-9 rounded-full p-2 text-[#493B2D] transition-all duration-300 hover:scale-110 hover:text-[#8B2635]"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Vinyl Record */}
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="group relative h-20 w-20 overflow-hidden rounded-full shadow-[0_8px_25px_rgba(36,26,20,0.3)] transition-transform duration-300 hover:scale-105"
        >
          <img
            src={track.image}
            alt={track.title}
            draggable="false"
            className={`h-full w-full rounded-full object-cover ${
              isPlaying ? "animate-spin" : ""
            }`}
            style={{ animationDuration: "40s" }}
          />

          <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            {isPlaying ? (
              <Pause size={24} fill="white" color="white" />
            ) : (
              <Play size={24} fill="white" color="white" />
            )}
          </span>
        </button>

        {/* Next Track */}
        <button
          onClick={() => changeTrack(1)}
          aria-label="Next track"
          className="absolute -right-9 rounded-full p-2 text-[#493B2D] transition-all duration-300 hover:scale-110 hover:text-[#8B2635]"
        >
          <ChevronRight size={22} />
        </button>

      </div>

      {/* Player Instruction */}
      <span className="rounded-full bg-[#493B2D]/20 px-3 py-1 text-[10px] font-semibold tracking-widest text-[#FFF8E9]">
        {isPlaying ? "Live More" : "Tap For Music"}
      </span>

    </div>
  );
};
