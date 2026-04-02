import { useState } from "react";
import { useMusic } from "../context/MusicContext";
import TrackCard from "./TrackCard";
import { MusicNoteIcon, UploadIcon } from "./Icons";
import UploadModal from "./UploadModal";

type SortKey = "newest" | "popular" | "most_liked" | "alphabetical";

export default function TrackList() {
  const { filteredTracks, searchQuery, selectedGenre } = useMusic();
  const [sortKey, setSortKey] = useState<SortKey>("newest");
  const [showUpload, setShowUpload] = useState(false);

  const sorted = [...filteredTracks].sort((a, b) => {
    switch (sortKey) {
      case "newest":
        return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
      case "popular":
        return b.plays - a.plays;
      case "most_liked":
        return b.likes - a.likes;
      case "alphabetical":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const SORT_OPTIONS: { key: SortKey; label: string }[] = [
    { key: "newest", label: "Ən yeni" },
    { key: "popular", label: "Ən çox dinlənən" },
    { key: "most_liked", label: "Ən çox bəyənilən" },
    { key: "alphabetical", label: "A-Z" },
  ];

  return (
    <>
      <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-4 sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div>
            <h3 className="text-white font-bold text-lg">
              {searchQuery
                ? `"${searchQuery}" axtarış nəticələri`
                : selectedGenre !== "All"
                ? `${selectedGenre} Janrı`
                : "Bütün Mahnılar"}
            </h3>
            <p className="text-gray-500 text-sm mt-0.5">{sorted.length} mahnı tapıldı</p>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 flex-wrap">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setSortKey(opt.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  sortKey === opt.key
                    ? "bg-violet-600/20 text-violet-400 border border-violet-500/30"
                    : "bg-white/5 text-gray-500 hover:text-gray-300 border border-white/5 hover:border-white/10"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Column Headers */}
        {sorted.length > 0 && (
          <div className="flex items-center gap-4 px-3 mb-2 text-gray-600 text-xs font-medium uppercase tracking-wider">
            <div className="w-8">#</div>
            <div className="w-12" />
            <div className="flex-1">Başlıq</div>
            <div className="hidden sm:block w-24">Janr</div>
            <div className="hidden md:block w-16">Oxutma</div>
            <div className="w-12 text-right">Müddət</div>
            <div className="w-16" />
          </div>
        )}

        {/* Tracks */}
        {sorted.length > 0 ? (
          <div className="space-y-1">
            {sorted.map((track, i) => (
              <TrackCard key={track.id} track={track} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
              <MusicNoteIcon className="w-8 h-8 text-gray-600" />
            </div>
            <div className="text-center">
              <p className="text-white font-semibold">
                {searchQuery || selectedGenre !== "All" ? "Nəticə tapılmadı" : "Hələ mahnı yoxdur"}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                {searchQuery || selectedGenre !== "All"
                  ? "Başqa axtarış termini sınayın"
                  : "İlk mahnını yükləyən sən ol!"}
              </p>
            </div>
            {!searchQuery && selectedGenre === "All" && (
              <button
                onClick={() => setShowUpload(true)}
                className="flex items-center gap-2 bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/30 text-violet-400 font-semibold px-5 py-2.5 rounded-xl transition-all text-sm"
              >
                <UploadIcon className="w-4 h-4" />
                İlk Mahnını Yüklə
              </button>
            )}
          </div>
        )}
      </div>

      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
    </>
  );
}
