import { useRef } from "react";
import { useMusic } from "../context/MusicContext";
import {
  PlayIcon,
  PauseIcon,
  NextIcon,
  PrevIcon,
  ShuffleIcon,
  RepeatIcon,
  VolumeIcon,
  HeartIcon,
  EqIcon,
} from "./Icons";
import { formatDuration } from "../utils/formatters";

export default function Player() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    isShuffled,
    repeatMode,
    togglePlay,
    seekTo,
    setVolume,
    toggleMute,
    nextTrack,
    prevTrack,
    toggleShuffle,
    toggleRepeat,
    likeTrack,
    username,
  } = useMusic();

  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    seekTo(Math.max(0, Math.min(duration, ratio * duration)));
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeRef.current) return;
    const rect = volumeRef.current.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setVolume(Math.max(0, Math.min(1, ratio)));
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;
  const isLiked = currentTrack ? currentTrack.likedBy.includes(username) : false;

  if (!currentTrack) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-40 h-20 bg-black/90 border-t border-white/5 backdrop-blur-xl flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-600">
          <EqIcon className="w-5 h-5" />
          <span className="text-sm">Mahnı seçin və dinləyin</span>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 border-t border-white/5 backdrop-blur-xl">
      {/* Progress Bar */}
      <div
        ref={progressRef}
        onClick={handleProgressClick}
        className="w-full h-1 bg-white/10 cursor-pointer group"
      >
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-purple-500 relative transition-all duration-100"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>

      <div className="flex items-center gap-4 px-4 py-3 max-w-screen-xl mx-auto">
        {/* Track Info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${currentTrack.coverColor} flex items-center justify-center flex-shrink-0 shadow-lg`}
          >
            <div className="flex items-end gap-0.5 h-5">
              {isPlaying
                ? [1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-1 bg-white rounded-full"
                      style={{
                        height: "8px",
                        animation: `equalizerBar ${0.4 + i * 0.15}s ease-in-out infinite alternate`,
                      }}
                    />
                  ))
                : (
                  <svg className="w-5 h-5 text-white/70" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                )}
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-white font-semibold text-sm truncate">{currentTrack.title}</p>
            <p className="text-gray-400 text-xs truncate">{currentTrack.artist}</p>
          </div>
          <button
            onClick={() => likeTrack(currentTrack.id, username)}
            className={`ml-2 p-1.5 rounded-lg transition-all flex-shrink-0 ${
              isLiked ? "text-pink-500" : "text-gray-600 hover:text-pink-400"
            }`}
          >
            <HeartIcon className="w-4 h-4" filled={isLiked} />
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <div className="flex items-center gap-2">
            {/* Shuffle */}
            <button
              onClick={toggleShuffle}
              className={`p-2 rounded-lg transition-all hidden sm:flex ${
                isShuffled ? "text-violet-400" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <ShuffleIcon className="w-4 h-4" />
            </button>

            {/* Prev */}
            <button
              onClick={prevTrack}
              className="p-2 rounded-lg text-gray-300 hover:text-white transition-all"
            >
              <PrevIcon className="w-5 h-5" />
            </button>

            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className="w-11 h-11 rounded-full bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-violet-900/40"
            >
              {isPlaying ? <PauseIcon className="w-5 h-5 text-white" /> : <PlayIcon className="w-5 h-5 text-white ml-0.5" />}
            </button>

            {/* Next */}
            <button
              onClick={nextTrack}
              className="p-2 rounded-lg text-gray-300 hover:text-white transition-all"
            >
              <NextIcon className="w-5 h-5" />
            </button>

            {/* Repeat */}
            <button
              onClick={toggleRepeat}
              className={`p-2 rounded-lg transition-all hidden sm:flex ${
                repeatMode !== "none" ? "text-violet-400" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <RepeatIcon className="w-4 h-4" one={repeatMode === "one"} />
            </button>
          </div>

          {/* Time */}
          <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
            <span>{formatDuration(currentTime)}</span>
            <span>/</span>
            <span>{formatDuration(duration)}</span>
          </div>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2 flex-1 justify-end">
          <button onClick={toggleMute} className="text-gray-400 hover:text-white transition-colors p-1">
            <VolumeIcon className="w-4 h-4" muted={isMuted} />
          </button>
          <div
            ref={volumeRef}
            onClick={handleVolumeClick}
            className="w-20 h-1 bg-white/10 rounded-full cursor-pointer group hidden sm:block"
          >
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full relative"
              style={{ width: `${isMuted ? 0 : volume * 100}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes equalizerBar {
          from { height: 4px; }
          to { height: 18px; }
        }
      `}</style>
    </div>
  );
}
