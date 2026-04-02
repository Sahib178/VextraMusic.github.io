import { useState, useRef, useCallback } from "react";
import { useMusic } from "../context/MusicContext";
import { UploadIcon, CloseIcon, MusicNoteIcon } from "./Icons";
import { Genre } from "../types";

const GENRES: Genre[] = ["Pop", "Rock", "Hip-Hop", "Electronic", "Jazz", "Classical", "R&B", "Metal", "Folk", "Other"];

interface UploadModalProps {
  onClose: () => void;
}

export default function UploadModal({ onClose }: UploadModalProps) {
  const { uploadTrack, username } = useMusic();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState<Genre>("Pop");
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    if (!f.type.startsWith("audio/")) {
      setError("Yalnız audio fayllar qəbul edilir (MP3, WAV, OGG, FLAC)");
      return;
    }
    if (f.size > 50 * 1024 * 1024) {
      setError("Fayl ölçüsü 50MB-dan çox ola bilməz");
      return;
    }
    setError("");
    setFile(f);
    // Auto-fill title from filename
    if (!title) {
      const name = f.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
      setTitle(name);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [title]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) { setError("Fayl seçin"); return; }
    if (!title.trim()) { setError("Başlıq daxil edin"); return; }
    if (!artist.trim()) { setError("Sənətçi adı daxil edin"); return; }

    setUploading(true);
    await new Promise((r) => setTimeout(r, 600));

    uploadTrack(file, {
      title: title.trim(),
      artist: artist.trim(),
      genre,
      uploadedBy: username,
    });

    setUploading(false);
    setSuccess(true);
    setTimeout(() => onClose(), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-purple-600/10 rounded-3xl blur-xl" />
        <div className="relative bg-gray-900 border border-white/10 rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center">
                <UploadIcon className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold text-white">Musiqi Yüklə</h2>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10">
              <CloseIcon />
            </button>
          </div>

          {success ? (
            <div className="flex flex-col items-center py-8 gap-4">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-white font-bold text-lg">Musiqi uğurla yükləndi!</p>
              <p className="text-gray-400 text-sm">Hər kəs indi dinləyə bilər</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Drop Zone */}
              <div
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
                  dragging
                    ? "border-violet-500 bg-violet-500/10"
                    : file
                    ? "border-green-500/50 bg-green-500/5"
                    : "border-white/10 hover:border-violet-500/50 hover:bg-white/5"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                />
                {file ? (
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                      <MusicNoteIcon className="w-6 h-6 text-green-400" />
                    </div>
                    <p className="text-white font-medium text-sm">{file.name}</p>
                    <p className="text-gray-500 text-xs">{(file.size / (1024 * 1024)).toFixed(1)} MB</p>
                    <p className="text-violet-400 text-xs">Dəyişmək üçün klik edin</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">
                      <UploadIcon className="w-6 h-6 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">Faylı buraya atın və ya klik edin</p>
                      <p className="text-gray-500 text-xs mt-1">MP3, WAV, OGG, FLAC • Maks. 50MB</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="text-gray-400 text-xs font-medium mb-1.5 block">Mahnı Adı *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Mahnının adı"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                  maxLength={60}
                />
              </div>

              {/* Artist */}
              <div>
                <label className="text-gray-400 text-xs font-medium mb-1.5 block">Sənətçi *</label>
                <input
                  type="text"
                  value={artist}
                  onChange={(e) => setArtist(e.target.value)}
                  placeholder="Sənətçi / Qrup adı"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm"
                  maxLength={60}
                />
              </div>

              {/* Genre */}
              <div>
                <label className="text-gray-400 text-xs font-medium mb-1.5 block">Janr</label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value as Genre)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all text-sm appearance-none cursor-pointer"
                  style={{ backgroundColor: "#111827" }}
                >
                  {GENRES.map((g) => (
                    <option key={g} value={g} style={{ backgroundColor: "#111827" }}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-violet-900/40 flex items-center justify-center gap-2"
              >
                {uploading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
                      <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Yüklənir...
                  </>
                ) : (
                  <>
                    <UploadIcon className="w-5 h-5" />
                    Paylaş
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
