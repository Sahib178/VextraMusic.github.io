import { MusicProvider, useMusic } from "./context/MusicContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrackList from "./components/TrackList";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";
import UsernameModal from "./components/UsernameModal";

function AppContent() {
  const { username } = useMusic();

  if (!username) {
    return <UsernameModal />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      <main className="max-w-screen-xl mx-auto px-4 pt-32 pb-32">
        {/* Hero */}
        <div className="mb-6">
          <Hero />
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
          {/* Track List */}
          <TrackList />

          {/* Sidebar */}
          <div className="space-y-4">
            <Sidebar />
          </div>
        </div>
      </main>

      {/* Player */}
      <Player />
    </div>
  );
}

export default function App() {
  return (
    <MusicProvider>
      <AppContent />
    </MusicProvider>
  );
}
