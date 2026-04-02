import { useState } from "react";
import { useMusic } from "../context/MusicContext";
import { SearchIcon, UploadIcon, UserIcon, MusicNoteIcon } from "./Icons";
import UploadModal from "./UploadModal";

const GENRES = ["All", "Pop", "Rock", "Hip-Hop", "Electronic", "Jazz", "Classical", "R&B", "Metal", "Folk", "Other"];

export default function Navbar() {
  const { searchQuery, setSearchQuery, selectedGenre, setSelectedGenre, username, tracks } = useMusic();
  const [showUpload, setShowUpload] = useState(false);

  return (
    <>
      {/* Top Nav */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-900/40">
              <MusicNoteIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black text-white tracking-tight">Vextra</span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md mx-auto relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Mahnı, sənətçi axtar..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20 transition-all text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                </svg>
              </button>
            )}
          </div>

          {/* Right */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Track count */}
            <span className="hidden sm:flex text-gray-500 text-xs items-center gap-1">
              <MusicNoteIcon className="w-3.5 h-3.5" />
              {tracks.length} mahnı
            </span>

            <button
              onClick={() => setShowUpload(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold px-4 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-violet-900/30 text-sm"
            >
              <UploadIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Yüklə</span>
            </button>

            {/* User */}
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
              <UserIcon className="w-4 h-4 text-violet-400" />
              <span className="text-white text-sm font-medium hidden sm:block">{username}</span>
            </div>
          </div>
        </div>

        {/* Genre Filter */}
        <div className="border-t border-white/5 px-4 py-2 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-2 max-w-screen-xl mx-auto w-max">
            {GENRES.map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  selectedGenre === g
                    ? "bg-violet-600 text-white shadow-md shadow-violet-900/40"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </header>

      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
    </>
  );
}
