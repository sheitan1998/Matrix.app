import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Play } from "lucide-react";
import { loadYouTubeIframeApi } from "@/lib/youtubeIframe";
import ChildPlayerControls from "@/components/parental/child/video/ChildPlayerControls";

export default function ChildYouTubePlayer({ item, onEnded, onBack }) {
  const containerId = `yt-player-${item.id}`;
  const playerRef = useRef(null);
  const readyRef = useRef(false);
  const apiFailedRef = useRef(false);
  const onEndedRef = useRef(onEnded);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [apiFailed, setApiFailed] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    onEndedRef.current = onEnded;
  }, [onEnded]);

  useEffect(() => {
    let cancelled = false;
    let loadTimeout = null;

    const fail = () => {
      if (cancelled) return;
      apiFailedRef.current = true;
      setApiFailed(true);
      setReady(false);
    };

    loadTimeout = setTimeout(fail, 8000);

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || apiFailedRef.current) return;
        playerRef.current = new YT.Player(containerId, {
          width: "100%",
          height: "100%",
          videoId: item.youtubeId,
          playerVars: {
            autoplay: 1,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            fs: 0,
            controls: 0,
            disablekb: 1,
            enablejsapi: 1,
            origin: window.location.origin,
            hl: "fr",
          },
          events: {
            onReady: () => {
              clearTimeout(loadTimeout);
              readyRef.current = true;
              if (!cancelled) setReady(true);
            },
            onStateChange: (event) => {
              if (event.data === 0) {
                setPlaying(false);
                onEndedRef.current?.();
              } else if (event.data === 1) {
                setPlaying(true);
              } else if (event.data === 2 || event.data === 5) {
                setPlaying(false);
              }
            },
            onError: () => {
              if (!cancelled) setVideoError(true);
            },
          },
        });
      })
      .catch(fail);

    return () => {
      cancelled = true;
      clearTimeout(loadTimeout);
      try {
        playerRef.current?.destroy?.();
      } catch {
        // Le lecteur a déjà été retiré.
      }
      playerRef.current = null;
    };
  }, [containerId, item.youtubeId]);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    if (playing) player.pauseVideo?.();
    else player.playVideo?.();
  };

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_18px_45px_rgba(8,4,20,0.35)]">
        {videoError ? (
          <div className="grid h-full place-items-center bg-[#1C1430] p-4 text-center text-[#F8F1E5]">
            <div>
              <p className="text-sm font-black">Cette vidéo n'est pas disponible.</p>
              <p className="mt-1 text-xs text-[#F8F1E5]/60">Choisis une autre vidéo dans la liste.</p>
              <button type="button" onClick={onBack} className="mt-4 inline-flex items-center gap-1.5 rounded-2xl bg-[#FFF6E6] px-4 py-2.5 text-xs font-black text-[#3B2A4A]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Retour à la liste
              </button>
            </div>
          </div>
        ) : apiFailed ? (
          <iframe
            src={`https://www.youtube.com/embed/${item.youtubeId}?playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&fs=0&hl=fr`}
            title={item.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen={false}
          />
        ) : (
          <>
            <div id={containerId} className="absolute inset-0 h-full w-full" />
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Mettre la vidéo en pause" : "Lire la vidéo"}
              className="absolute inset-0 z-20 h-full w-full cursor-pointer bg-transparent focus:outline-none"
            />
            {!playing && (
              <span className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-[#FFF6E6]/95 text-[#3B2A4A] shadow-xl">
                  <Play className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true" />
                </span>
              </span>
            )}
          </>
        )}
      </div>

      <ChildPlayerControls
        playing={playing}
        ready={!apiFailed && !videoError}
        onToggle={togglePlay}
        onEnd={onEnded}
        onBack={onBack}
      />
    </div>
  );
}