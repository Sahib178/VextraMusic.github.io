import { useState } from "react";
import { Track } from "../types";
import { useMusic } from "../context/MusicContext";
import { PlayIcon, HeartIcon, TrashIcon, PlayCountIcon, EqIcon } from "./Icons";
import { formatDuration, formatTimeAgo } from "../utils/formatters";

interface TrackCardProps {
  track: Track;
  index: number;
}

export default function TrackCard({ track, index }: TrackCardProps) {
  const { currentTrack, isPlaying, playTrack, pauseTrack, likeTrack, deleteTrack, username } = useMusic();
  const [showDelete, setShowDelete] = useState(false);

  const isActive = currentTrack?.id === track.id;
  const isLiked = track.likedBy.includes(username);
  const isOwner = track.uploadedBy === username;
  const hasFile = !!track.fileUrl;

  const handlePlay = () => {
    if (!hasFile) return;
    if (isActive && isPlaying) pauseTrack();
    else playTrack(track);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (username) likeTrack(track.id, username);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (showDelete) {
      deleteTrack(track.id, username);
      setShowDelete(false);
    } else {
      setShowDelete(true);
      setTimeout(() => setShowDelete(false), 3000);
    }
  };

  return (
    <div
      className={`group relative flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-all duration-200 ${
        isActive
          ? "bg-violet-500/15 border border-violet-500/30"
          : "border border-transparent hover:bg-white/5 hover:border-white/10"
      }`}
      onClick={handlePlay}
    >
      {/* Index / EQ */}
      <div className="w-8 text-center flex-shrink-0">
        {isActive && isPlaying ? (
          <EqIcon className="w-5 h-5 text-violet-400 mx-auto" animated />
        ) : (
          <span className={`text-sm font-medium ${isActive ? "text-violet-400" : "text-gray-500 group-hover:hidden"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        {!isActive && (
          <button className="hidden group-hover:flex items-center justify-center w-full h-full text-white">
            <PlayIcon className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Cover */}
      <div
        className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${track.coverColor} flex items-center justify-center flex-shrink-0 shadow-md`}
      >
        {isActive && isPlaying ? (
          <div className="flex items-end gap-0.5 h-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-1 bg-white rounded-full animate-pulse"
                style={{
                  height: `${Math.random() * 12 + 8}px`,
                  animationDelay: `${i * 0.15}s`,
                  animationDuration: `${0.5 + Math.random() * 0.5}s`,
                }}
              />
            ))}
          </div>
        ) : (
          <svg className="w-5 h-5 text-white/70" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
        )}
        {!hasFile && (
          <div className="absolute inset-0 bg-black/60 rounded-xl flex items-center justify-center">
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-sm truncate ${isActive ? "text-violet-300" : "text-white"}`}>{track.title}</p>
        <p className="text-gray-400 text-xs truncate mt-0.5">{track.artist}</p>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-gray-600 text-xs">{track.uploadedBy}</span>
          <span className="text-gray-700 text-xs">•</span>
          <span className="text-gray-600 text-xs">{formatTimeAgo(track.uploadedAt)}</span>
        </div>
      </div>

      {/* Genre Badge */}
      <div className="hidden sm:block">
        <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs">
          {track.genre}
        </span>
      </div>

      {/* Stats */}
      <div className="hidden md:flex items-center gap-4 text-gray-500 text-xs">
        <div className="flex items-center gap-1">
          <PlayCountIcon className="w-3 h-3" />
          <span>{track.plays}</span>
        </div>
      </div>

      {/* Duration */}
      <div className="text-gray-500 text-sm font-mono">{formatDuration(track.duration)}</div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleLike}
          className={`p-2 rounded-lg transition-all ${
            isLiked ? "text-pink-500 hover:text-pink-400" : "text-gray-500 hover:text-pink-400"
          }`}
          title="Bəyən"
        >
          <HeartIcon className="w-4 h-4" filled={isLiked} />
        </button>
        {isOwner && (
          <button
            onClick={handleDelete}
            className={`p-2 rounded-lg transition-all ${
              showDelete ? "text-red-400 bg-red-500/20 hover:bg-red-500/30" : "text-gray-500 hover:text-red-400"
            }`}
            title={showDelete ? "Silmək üçün yenidən klik edin" : "Sil"}
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Like count */}
      {track.likes > 0 && (
        <div className="flex items-center gap-1 text-pink-500 text-xs ml-1">
          <HeartIcon className="w-3 h-3" filled />
          <span>{track.likes}</span>
        </div>
      )}
    </div>
  );
}
