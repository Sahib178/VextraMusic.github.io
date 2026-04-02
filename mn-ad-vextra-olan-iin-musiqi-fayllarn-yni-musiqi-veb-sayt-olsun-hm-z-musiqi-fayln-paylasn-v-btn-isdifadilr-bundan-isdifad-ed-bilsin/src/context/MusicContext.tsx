import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from "react";
import { Track } from "../types";
import { generateId, randomCoverColor } from "../utils/formatters";

interface MusicContextType {
  tracks: Track[];
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffled: boolean;
  repeatMode: "none" | "one" | "all";
  uploadTrack: (file: File, meta: { title: string; artist: string; genre: string; uploadedBy: string }) => void;
  deleteTrack: (id: string, username: string) => void;
  playTrack: (track: Track) => void;
  pauseTrack: () => void;
  togglePlay: () => void;
  seekTo: (time: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  likeTrack: (id: string, username: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedGenre: string;
  setSelectedGenre: (g: string) => void;
  username: string;
  setUsername: (u: string) => void;
  filteredTracks: Track[];
}

const MusicContext = createContext<MusicContextType | null>(null);

const STORAGE_KEY = "vextra_tracks";
const USERNAME_KEY = "vextra_username";

function loadTracks(): Track[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return parsed.map((t: Track) => ({ ...t, uploadedAt: new Date(t.uploadedAt) }));
  } catch {
    return [];
  }
}

function saveTracks(tracks: Track[]) {
  // We only save metadata, not the actual file blob URLs (they're temporary)
  const toSave = tracks.map((t) => ({
    ...t,
    fileUrl: "", // blob URLs are not persistent
  }));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    // storage full, ignore
  }
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState<"none" | "one" | "all">("none");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [username, setUsernameState] = useState(() => {
    return localStorage.getItem(USERNAME_KEY) || "";
  });

  const audioRef = useRef<HTMLAudioElement>(new Audio());
  const blobUrlsRef = useRef<Map<string, string>>(new Map());

  // Load tracks from sessionStorage (with blob URLs)
  useEffect(() => {
    const saved = loadTracks();
    // Try to recover blob URLs from sessionStorage
    const sessionRaw = sessionStorage.getItem(STORAGE_KEY);
    if (sessionRaw) {
      try {
        const sessionTracks = JSON.parse(sessionRaw);
        const merged = saved.map((t) => {
          const s = sessionTracks.find((x: Track) => x.id === t.id);
          return s ? { ...t, fileUrl: s.fileUrl } : t;
        });
        setTracks(merged);
      } catch {
        setTracks(saved);
      }
    } else {
      setTracks(saved);
    }
  }, []);

  const saveTracksWithSession = useCallback((tracks: Track[]) => {
    saveTracks(tracks);
    // Save with blob URLs in sessionStorage
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(tracks.map((t) => ({ ...t, uploadedAt: t.uploadedAt.toISOString() }))));
    } catch {
      // ignore
    }
  }, []);

  const setUsername = (u: string) => {
    setUsernameState(u);
    localStorage.setItem(USERNAME_KEY, u);
  };

  const uploadTrack = useCallback(
    (file: File, meta: { title: string; artist: string; genre: string; uploadedBy: string }) => {
      const blobUrl = URL.createObjectURL(file);
      const id = generateId();
      blobUrlsRef.current.set(id, blobUrl);

      const tempAudio = new Audio(blobUrl);
      tempAudio.addEventListener("loadedmetadata", () => {
        const newTrack: Track = {
          id,
          title: meta.title,
          artist: meta.artist,
          genre: meta.genre,
          duration: tempAudio.duration,
          uploadedAt: new Date(),
          uploadedBy: meta.uploadedBy,
          coverColor: randomCoverColor(),
          fileUrl: blobUrl,
          fileName: file.name,
          fileSize: file.size,
          plays: 0,
          likes: 0,
          likedBy: [],
        };
        setTracks((prev) => {
          const updated = [newTrack, ...prev];
          saveTracksWithSession(updated);
          return updated;
        });
      });
      tempAudio.load();
    },
    [saveTracksWithSession]
  );

  const deleteTrack = useCallback(
    (id: string, uname: string) => {
      setTracks((prev) => {
        const track = prev.find((t) => t.id === id);
        if (!track || track.uploadedBy !== uname) return prev;
        if (blobUrlsRef.current.has(id)) {
          URL.revokeObjectURL(blobUrlsRef.current.get(id)!);
          blobUrlsRef.current.delete(id);
        }
        const updated = prev.filter((t) => t.id !== id);
        saveTracksWithSession(updated);
        return updated;
      });
      if (currentTrack?.id === id) {
        audioRef.current.pause();
        setCurrentTrack(null);
        setIsPlaying(false);
      }
    },
    [currentTrack, saveTracksWithSession]
  );

  const playTrack = useCallback(
    (track: Track) => {
      if (!track.fileUrl) return;
      if (currentTrack?.id === track.id) {
        audioRef.current.play();
        setIsPlaying(true);
        return;
      }
      audioRef.current.pause();
      audioRef.current.src = track.fileUrl;
      audioRef.current.load();
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
      setCurrentTrack(track);
      setIsPlaying(true);
      // Increment plays
      setTracks((prev) => {
        const updated = prev.map((t) => (t.id === track.id ? { ...t, plays: t.plays + 1 } : t));
        saveTracksWithSession(updated);
        return updated;
      });
    },
    [currentTrack, saveTracksWithSession]
  );

  const pauseTrack = useCallback(() => {
    audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) pauseTrack();
    else if (currentTrack) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [isPlaying, currentTrack, pauseTrack]);

  const seekTo = useCallback((time: number) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    audioRef.current.volume = v;
    if (v > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      audioRef.current.muted = !prev;
      return !prev;
    });
  }, []);

  const getPlayQueue = useCallback(
    (trackList = tracks) => {
      if (isShuffled) {
        return [...trackList].sort(() => Math.random() - 0.5);
      }
      return trackList;
    },
    [tracks, isShuffled]
  );

  const nextTrack = useCallback(() => {
    if (!currentTrack) return;
    const queue = getPlayQueue();
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const next = queue[(idx + 1) % queue.length];
    if (next) playTrack(next);
  }, [currentTrack, getPlayQueue, playTrack]);

  const prevTrack = useCallback(() => {
    if (!currentTrack) return;
    if (currentTime > 3) {
      seekTo(0);
      return;
    }
    const queue = getPlayQueue();
    const idx = queue.findIndex((t) => t.id === currentTrack.id);
    const prev = queue[(idx - 1 + queue.length) % queue.length];
    if (prev) playTrack(prev);
  }, [currentTrack, currentTime, getPlayQueue, playTrack, seekTo]);

  const toggleShuffle = useCallback(() => setIsShuffled((p) => !p), []);

  const toggleRepeat = useCallback(() => {
    setRepeatMode((p) => (p === "none" ? "all" : p === "all" ? "one" : "none"));
  }, []);

  const likeTrack = useCallback(
    (id: string, uname: string) => {
      if (!uname) return;
      setTracks((prev) => {
        const updated = prev.map((t) => {
          if (t.id !== id) return t;
          const alreadyLiked = t.likedBy.includes(uname);
          return {
            ...t,
            likes: alreadyLiked ? t.likes - 1 : t.likes + 1,
            likedBy: alreadyLiked ? t.likedBy.filter((u) => u !== uname) : [...t.likedBy, uname],
          };
        });
        saveTracksWithSession(updated);
        return updated;
      });
    },
    [saveTracksWithSession]
  );

  // Audio events
  useEffect(() => {
    const audio = audioRef.current;
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => {
      if (repeatMode === "one") {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else if (repeatMode === "all") {
        nextTrack();
      } else {
        nextTrack();
        setIsPlaying(false);
      }
    };
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    audio.volume = volume;
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, [repeatMode, nextTrack, volume]);

  const filteredTracks = tracks.filter((t) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q || t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q) || t.uploadedBy.toLowerCase().includes(q);
    const matchesGenre = selectedGenre === "All" || t.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <MusicContext.Provider
      value={{
        tracks,
        currentTrack,
        isPlaying,
        currentTime,
        duration,
        volume,
        isMuted,
        isShuffled,
        repeatMode,
        uploadTrack,
        deleteTrack,
        playTrack,
        pauseTrack,
        togglePlay,
        seekTo,
        setVolume,
        toggleMute,
        nextTrack,
        prevTrack,
        toggleShuffle,
        toggleRepeat,
        likeTrack,
        searchQuery,
        setSearchQuery,
        selectedGenre,
        setSelectedGenre,
        username,
        setUsername,
        filteredTracks,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used within MusicProvider");
  return ctx;
}
