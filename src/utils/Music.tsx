import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import songFile from "../assets/audio.mp4";

export default function MusicConsent() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [showPrompt, setShowPrompt] = useState(true);

  const handleYes = () => {
    setShowPrompt(false);
    audioRef.current?.play().catch(() => {});
  };

  const handleNo = () => {
    setShowPrompt(false);
  };

  return (
    <>
      {showPrompt && (
        <div className="flex flex-col items-center justify-center space-y-4 p-4">
          <p className="text-xl text-pink-600 font-bold">
            Do you want a song? 🎵
          </p>
          <div className="flex gap-4">
            <Button onClick={handleYes} className="bg-pink-500 hover:bg-pink-600">
              Yes 💖
            </Button>
            <Button onClick={handleNo} variant="outline">
              No 🙃
            </Button>
          </div>
        </div>
      )}

      {/* Hidden audio element */}
      <audio ref={audioRef} src={songFile} loop />
    </>
  );
}
