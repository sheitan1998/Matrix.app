import React, { useRef, useState } from "react";
import { Music, Play } from "lucide-react";
import ChildPlayerControls from "@/components/parental/child/video/ChildPlayerControls";

export default function ChildFilePlayer({ item, onEnded, onBack }) {
  const mediaRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const isAudio = item.fileKind === "audio";

  const toggle = () => {
    const media = mediaRef.current;
    if (!media) return;
    if (media.paused) {
      media.play().catch(() => setError(true));
    } else {
      media.pause();
    }
  };

  const handleEnded = () => {
    setPlaying(false);
    onEnded();
  };

  return (
    <div>
      {error ? (
        <div className="grid aspect-video w-full place-items-center rounded-2xl bg-[#1C1430] p-4 text-center text-[#F8F1E5]">
          <div>
            <p className="text-sm font-black">Ce média n'est pas disponible.</p>
            <button type="button" onClick={onBack} className="mt-3 rounded-2xl bg-[#FFF6E6] px-4 py-2.5 text-xs font-black text-[#3B2A4A]">
              Retour à la liste
            </button>
          </div>
        </div>
      ) : isAudio ? (
        <div className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#2B1B4D_0%,#3B2A6B_55%,#1C1430_100%)] p-4 text-center text-[#F8F1E5]">
          <div>
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#C4B5FD]/15 text-[#F2B880]">
              <Music className="h-10 w-10" aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm font-black text-[#FFF6E6]">{item.title}</p>
            <p className="text-xs text-[#F8F1E5]/55">{item.duration}</p>
          </div>
          <audio
            ref={mediaRef}
            src={item.fileSrc}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={handleEnded}
            onError={() => setError(true)}
          />
          <button type="button" onClick={toggle} aria-label={playing ? "Mettre en pause" : "Lire l'audio"} className="absolute inset-0 z-10 h-full w-full bg-transparent" />
          {!playing && (
            <span className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-[#FFF6E6]/95 text-[#3B2A4A] shadow-xl">
                <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true" />
              </span>
            </span>
          )}
        </div>
      ) : (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
          <video
            ref={mediaRef}
            src={item.fileSrc}
            playsInline
            preload="metadata"
            className="h-full w-full object-contain"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={handleEnded}
            onError={() => setError(true)}
          />
          <button type="button" onClick={toggle} aria-label={playing ? "Mettre en pause" : "Lire la vidéo"} className="absolute inset-0 z-10 h-full w-full bg-transparent" />
          {!playing && (
            <span className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-[#FFF6E6]/95 text-[#3B2A4A] shadow-xl">
                <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true" />
              </span>
            </span>
          )}
        </div>
      )}

      <ChildPlayerControls
        playing={playing}
        ready={!error}
        onToggle={toggle}
        onEnd={onEnded}
        onBack={onBack}
      />
    </div>
  );
}