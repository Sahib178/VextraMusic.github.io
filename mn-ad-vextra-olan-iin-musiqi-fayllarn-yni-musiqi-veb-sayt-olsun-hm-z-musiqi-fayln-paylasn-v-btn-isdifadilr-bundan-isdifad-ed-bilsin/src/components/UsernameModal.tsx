import { useState } from "react";
import { useMusic } from "../context/MusicContext";
import { MusicNoteIcon } from "./Icons";

export default function UsernameModal() {
  const { setUsername } = useMusic();
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || trimmed.length < 2) {
      setError("Ən azı 2 simvol olmalıdır");
      return;
    }
    if (trimmed.length > 20) {
      setError("Maksimum 20 simvol ola bilər");
      return;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(trimmed)) {
      setError("Yalnız hərf, rəqəm və _ işarəsi istifadə edin");
      return;
    }
    setUsername(trimmed);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className="relative w-full max-w-md mx-4">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-purple-600/20 rounded-3xl blur-xl" />

        <div className="relative bg-gray-900 border border-white/10 rounded-3xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center mb-4 shadow-lg shadow-violet-900/50">
              <MusicNoteIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tight">Vextra</h1>
            <p className="text-gray-400 text-sm mt-1">Musiqi Paylaşım Platforması</p>
          </div>

          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold text-white mb-1">Xoş Gəldiniz! 🎵</h2>
            <p className="text-gray-400 text-sm">Davam etmək üçün istifadəçi adı seçin</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError("");
                }}
                placeholder="İstifadəçi adınız (məs: musiclover99)"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                autoFocus
                maxLength={20}
              />
              {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-violet-900/40 hover:shadow-violet-900/60 hover:scale-[1.02] active:scale-[0.98]"
            >
              Platforma Daxil Ol
            </button>
          </form>

          <p className="text-center text-gray-500 text-xs mt-4">
            Yüklənmiş musiqilər hamı tərəfindən dinlənilə bilər
          </p>
        </div>
      </div>
    </div>
  );
}
