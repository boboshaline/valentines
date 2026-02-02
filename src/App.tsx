import { useRef, useState } from "react";
import { Route, Routes } from "react-router-dom";
import songFile from "./assets/audio.mp4"; 
import { HomePage } from "./utils/Homepage";
import { Results } from "./utils/Results";

interface AppProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export default function App({ darkMode, setDarkMode }: AppProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [musicStarted, setMusicStarted] = useState(false);
  const [showMusicPrompt, setShowMusicPrompt] = useState(true);

  const playMusic = () => {
    if (!musicStarted) {
      audioRef.current?.play().catch(() => {});
      setMusicStarted(true);
    }
  };

  const handleYesMusic = () => {
    playMusic();
    setShowMusicPrompt(false);
  };

  const handleNoMusic = () => {
    setShowMusicPrompt(false);
  };

  return (
    <div className="relative min-h-screen">
      {/* Hidden Audio Element */}
      <audio ref={audioRef} src={songFile} loop />

      {/* Music Prompt */}
      {showMusicPrompt && (
        <div className="fixed inset-0 bg-white/80 dark:bg-black/70 flex flex-col items-center justify-center z-50 space-y-4">
          <p className="text-2xl sm:text-3xl font-bold text-pink-600 text-center">
            Do you want a song to start? 🎵
          </p>
          <div className="flex gap-4">
            <button
              className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-lg shadow-lg"
              onClick={handleYesMusic}
            >
              Yes 💖
            </button>
            <button
              className="px-4 py-2 border border-pink-400 hover:bg-pink-100 dark:hover:bg-pink-700 rounded-lg text-pink-500 dark:text-pink-300"
              onClick={handleNoMusic}
            >
              No 🙃
            </button>
          </div>
        </div>
      )}

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />
        <Route
          path="/results"
          element={
            <Results
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          }
        />
      </Routes>
    </div>
  );
}
