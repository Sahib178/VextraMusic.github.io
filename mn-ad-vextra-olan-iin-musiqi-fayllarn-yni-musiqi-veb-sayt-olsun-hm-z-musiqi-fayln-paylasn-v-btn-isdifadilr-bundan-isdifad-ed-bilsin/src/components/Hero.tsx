import { useState } from "react";
import { useMusic } from "../context/MusicContext";
import { UploadIcon } from "./Icons";
import UploadModal from "./UploadModal";

export default function Hero() {
  const { tracks } = useMusic();
  const [showUpload, setShowUpload] = useState(false);

  const totalPlays = tracks.reduce((a, t) => a + t.plays, 0);
  const totalLikes = tracks.reduce((a, t) => a + t.likes, 0);

  return (
    <>
      <div
        className="relative overflow-hidden rounded-3xl"
        style={{
          background: "linear-gradient(135deg, #1a0533 0%, #0f0520 50%, #0d1033 100%)",
          minHeight: "220px",
        }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 opacity-20 rounded-3xl"
          style={{
            backgroundImage: "url('/images/hero-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/60 via-transparent to-purple-900/40 rounded-3xl" />

        {/* Animated circles */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl" />

        {/* Content */}
        <div className="relative z-10 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-semibold tracking-wide uppercase">
                🎵 Platforma
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-2 leading-tight">
              Musiqini <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Paylaş</span>
              <br />Hamı ilə Dinlə
            </h2>
            <p className="text-gray-400 text-sm max-w-md">
              Öz musiqinizi yükləyin, dostlarınızla paylaşın. Bütün istifadəçilər pulsuz dinləyə bilər.
            </p>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-4">
              <div>
                <p className="text-2xl font-black text-white">{tracks.length}</p>
                <p className="text-gray-400 text-xs">Mahnı</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <p className="text-2xl font-black text-white">{totalPlays}</p>
                <p className="text-gray-400 text-xs">Dinləmə</p>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div>
                <p className="text-2xl font-black text-white">{totalLikes}</p>
                <p className="text-gray-400 text-xs">Bəyənmə</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowUpload(true)}
            className="flex-shrink-0 flex items-center gap-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-bold px-6 py-3.5 rounded-2xl transition-all duration-200 shadow-xl shadow-violet-900/50 hover:scale-105 active:scale-95 text-sm"
          >
            <UploadIcon className="w-5 h-5" />
            Musiqi Yüklə
          </button>
        </div>
      </div>

      {showUpload && <UploadModal onClose={() => setShowUpload(false)} />}
    </>
  );
}
