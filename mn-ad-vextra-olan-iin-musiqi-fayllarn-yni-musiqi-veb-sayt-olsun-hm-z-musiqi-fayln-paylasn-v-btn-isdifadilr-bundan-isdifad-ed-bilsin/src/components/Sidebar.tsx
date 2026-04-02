import { useMusic } from "../context/MusicContext";
import { HeartIcon, PlayCountIcon, UserIcon } from "./Icons";
import { formatDuration } from "../utils/formatters";

export default function Sidebar() {
  const { tracks, playTrack, currentTrack, username } = useMusic();

  const topTracks = [...tracks]
    .filter((t) => t.fileUrl)
    .sort((a, b) => b.plays - a.plays)
    .slice(0, 5);

  const recentTracks = [...tracks]
    .filter((t) => t.fileUrl)
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
    .slice(0, 5);

  const myTracks = tracks.filter((t) => t.uploadedBy === username && t.fileUrl);

  const SectionTrack = ({ track }: { track: typeof tracks[0] }) => {
    const isActive = currentTrack?.id === track.id;
    return (
      <div
        onClick={() => playTrack(track)}
        className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all group ${
          isActive ? "bg-violet-500/10" : "hover:bg-white/5"
        }`}
      >
        <div
          className={`w-9 h-9 rounded-lg bg-gradient-to-br ${track.coverColor} flex items-center justify-center flex-shrink-0`}
        >
          <svg className="w-4 h-4 text-white/70" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-xs font-medium truncate ${isActive ? "text-violet-300" : "text-gray-300"}`}>
            {track.title}
          </p>
          <p className="text-gray-500 text-xs truncate">{track.artist}</p>
        </div>
        <div className="text-gray-600 text-xs">{formatDuration(track.duration)}</div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Top Played */}
      {topTracks.length > 0 && (
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <PlayCountIcon className="w-4 h-4 text-violet-400" />
            <h4 className="text-white font-bold text-sm">Ən Çox Dinlənən</h4>
          </div>
          <div className="space-y-1">
            {topTracks.map((t) => (
              <SectionTrack key={t.id} track={t} />
            ))}
          </div>
        </div>
      )}

      {/* Recently Added */}
      {recentTracks.length > 0 && (
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <svg className="w-4 h-4 text-green-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" />
            </svg>
            <h4 className="text-white font-bold text-sm">Son Əlavə Edilən</h4>
          </div>
          <div className="space-y-1">
            {recentTracks.map((t) => (
              <SectionTrack key={t.id} track={t} />
            ))}
          </div>
        </div>
      )}

      {/* My Tracks */}
      {myTracks.length > 0 && (
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <UserIcon className="w-4 h-4 text-pink-400" />
            <h4 className="text-white font-bold text-sm">Mənim Mahnılarım</h4>
            <span className="ml-auto text-xs text-gray-500">{myTracks.length}</span>
          </div>
          <div className="space-y-1">
            {myTracks.map((t) => (
              <SectionTrack key={t.id} track={t} />
            ))}
          </div>
        </div>
      )}

      {/* Liked */}
      {(() => {
        const liked = tracks.filter((t) => t.likedBy.includes(username) && t.fileUrl);
        if (liked.length === 0) return null;
        return (
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <HeartIcon className="w-4 h-4 text-pink-500" filled />
              <h4 className="text-white font-bold text-sm">Bəyəndiklərim</h4>
              <span className="ml-auto text-xs text-gray-500">{liked.length}</span>
            </div>
            <div className="space-y-1">
              {liked.slice(0, 5).map((t) => (
                <SectionTrack key={t.id} track={t} />
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
