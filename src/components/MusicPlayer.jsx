import React, { useState, useRef } from "react";
import { weddingData } from "../data/weddingData";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((err) => {
          console.log("Audio play blocked by browser. User interaction needed first.");
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Hidden audio element */}
      <audio 
        ref={audioRef} 
        src={weddingData.playlistUrl} 
        loop
      />

      <button 
        onClick={togglePlay}
        className="w-12 h-12 bg-wedding-emerald text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border border-wedding-accent/20 hover:scale-105 active:scale-95"
        aria-label="Toggle Music"
      >
        {isPlaying ? (
          <span className="text-xl animate-pulse">⏸</span>
        ) : (
          <span className="text-xl transition-transform group-hover:scale-110">🎵</span>
        )}
      </button>

      {/* Mini notification label visible briefly */}
      <div className="absolute right-14 bottom-1 bg-white border border-wedding-accent/20 px-3 py-1.5 rounded-md shadow-sm whitespace-nowrap hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <span className="text-[10px] font-semibold text-wedding-emerald uppercase tracking-widest block">
          {isPlaying ? `Pause: ${weddingData.songTitle}` : `Play: ${weddingData.songTitle}`}
        </span>
      </div>
    </div>
  );
}
