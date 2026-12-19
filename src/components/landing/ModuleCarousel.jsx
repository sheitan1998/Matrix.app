import React, { useEffect, useRef, useState } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { isVideoMedia, mediaStyle } from "@/lib/homeCarousel";

const SHEEN_DURATION_MS = 800;
const SHEEN_SWAP_MS = 360;
const VIDEO_FALLBACK_MS = 15000;
const VIDEO_FAILED_FALLBACK_MS = 3000;

function MediaLayer({
  media,
  active,
  visible,
  reduced,
  alt,
  priority,
  loop,
  onVideoPlaying,
  onVideoEnded,
  onVideoFailed,
}) {
  const videoRef = useRef(null);
  const playbackRef = useRef({ active, visible, reduced });
  const handlersRef = useRef({});
  playbackRef.current = { active, visible, reduced };
  handlersRef.current = { onVideoPlaying, onVideoEnded, onVideoFailed };
  const video = isVideoMedia(media);
  const animated = !video && active && media?.ken_burns !== false && !reduced;

  useEffect(() => {
    if (!video || !videoRef.current) return;
    const element = videoRef.current;
    let cancelled = false;
    if (active && visible && !reduced) {
      try {
        const playPromise = element.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            if (!cancelled && playbackRef.current.active) handlersRef.current.onVideoFailed?.();
          });
        }
      } catch {
        if (!cancelled && playbackRef.current.active) handlersRef.current.onVideoFailed?.();
      }
    } else {
      try {
        element.pause();
        element.currentTime = 0;
      } catch {
        /* le media peut ne pas être prêt */
      }
    }
    return () => {
      cancelled = true;
    };
  }, [active, visible, reduced, video, media?.url]);

  const style = mediaStyle(media);

  if (video) {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${animated ? "carousel-ken-burns" : ""}`}>
        <video
          ref={videoRef}
          src={media.url}
          muted
          loop={loop}
          playsInline
          preload={active && visible ? "metadata" : "none"}
          style={style}
          className="h-full w-full pointer-events-none"
          aria-hidden="true"
          draggable={false}
          onPlaying={() => {
            const state = playbackRef.current;
            if (state.active && state.visible && !state.reduced) {
              handlersRef.current.onVideoPlaying?.();
            }
          }}
          onEnded={() => {
            if (playbackRef.current.active) handlersRef.current.onVideoEnded?.();
          }}
          onError={() => {
            if (playbackRef.current.active) handlersRef.current.onVideoFailed?.();
          }}
        />
      </div>
    );
  }

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${animated ? "carousel-ken-burns" : ""}`}>
      <img
        src={media.url}
        alt={active ? alt : ""}
        loading={active && priority ? "eager" : "lazy"}
        fetchPriority={active && priority ? "high" : undefined}
        decoding="async"
        style={style}
        className="h-full w-full pointer-events-none"
        draggable={false}
        aria-hidden={active ? undefined : true}
      />
    </div>
  );
}

export default function ModuleCarousel({
  media = [],
  config = {},
  fallback = null,
  alt = "",
  priority = false,
  overlay = null,
  paused = false,
  className = "",
}) {
  const items = (Array.isArray(media) ? media : []).filter((item) => item?.url);
  const count = items.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [visible, setVisible] = useState(false);
  const [videoStatus, setVideoStatus] = useState("idle");
  const [sheenActive, setSheenActive] = useState(false);
  const [sheenKey, setSheenKey] = useState(0);
  const rootRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, moved: false });
  const suppressClickRef = useRef(false);
  const indexRef = useRef(0);
  const pendingTargetRef = useRef(null);
  const pendingAdvanceRef = useRef(false);
  const transitionTimerRef = useRef(null);
  const sheenTimerRef = useRef(null);
  const nextRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const itemSignature = items.map((item) => item.id || item.url).join("|");
  const activeItem = items[index];
  const activeIsVideo = isVideoMedia(activeItem);
  const autoplayEnabled = count > 1 && !reduced && config?.autoplay !== false;
  const blocked = hovered || dragging || !visible || paused;
  const loopVideos = !(count > 1 && autoplayEnabled);

  useEffect(() => {
    setIndex(0);
    indexRef.current = 0;
    pendingTargetRef.current = null;
    pendingAdvanceRef.current = false;
    setVideoStatus("idle");
    setSheenActive(false);
    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (sheenTimerRef.current) {
      window.clearTimeout(sheenTimerRef.current);
      sheenTimerRef.current = null;
    }
  }, [itemSignature]);

  useEffect(() => {
    indexRef.current = index;
    setVideoStatus("idle");
    pendingAdvanceRef.current = false;
  }, [index]);

  useEffect(() => {
    if (!visible || reduced) setVideoStatus("idle");
  }, [visible, reduced]);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px", threshold: 0.1 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [itemSignature]);

  useEffect(
    () => () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      if (sheenTimerRef.current) window.clearTimeout(sheenTimerRef.current);
    },
    []
  );

  const commitSlide = (target) => {
    setIndex(target);
    indexRef.current = target;
    setVideoStatus("idle");
  };

  const scheduleSlide = (target) => {
    if (!count) return;
    const normalized = ((target % count) + count) % count;
    if (normalized === indexRef.current && pendingTargetRef.current === null) return;

    if (reduced) {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      if (sheenTimerRef.current) {
        window.clearTimeout(sheenTimerRef.current);
        sheenTimerRef.current = null;
      }
      pendingTargetRef.current = null;
      setSheenActive(false);
      commitSlide(normalized);
      return;
    }

    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (sheenTimerRef.current) {
      window.clearTimeout(sheenTimerRef.current);
      sheenTimerRef.current = null;
    }

    pendingTargetRef.current = normalized;
    setSheenKey((key) => key + 1);
    setSheenActive(true);

    transitionTimerRef.current = window.setTimeout(() => {
      commitSlide(normalized);
      transitionTimerRef.current = null;
    }, SHEEN_SWAP_MS);

    sheenTimerRef.current = window.setTimeout(() => {
      setSheenActive(false);
      pendingTargetRef.current = null;
      sheenTimerRef.current = null;
    }, SHEEN_DURATION_MS);
  };

  const goTo = (nextIndex) => scheduleSlide(nextIndex);
  const next = () => scheduleSlide((pendingTargetRef.current ?? indexRef.current) + 1);
  const prev = () => scheduleSlide((pendingTargetRef.current ?? indexRef.current) - 1);

  useEffect(() => {
    nextRef.current = next;
  });

  useEffect(() => {
    if (!autoplayEnabled || blocked || activeIsVideo) return undefined;
    const duration = Math.max(3, Number(config?.duration_seconds) || 8) * 1000;
    const timer = window.setTimeout(() => nextRef.current?.(), duration);
    return () => window.clearTimeout(timer);
  }, [autoplayEnabled, blocked, activeIsVideo, config?.duration_seconds, index]);

  useEffect(() => {
    if (!autoplayEnabled || blocked || !activeIsVideo) return undefined;
    if (videoStatus === "playing") return undefined;
    const duration = Math.max(3, Number(config?.duration_seconds) || 8) * 1000;
    const fallbackMs =
      videoStatus === "failed"
        ? VIDEO_FAILED_FALLBACK_MS
        : Math.max(VIDEO_FALLBACK_MS, duration);
    const timer = window.setTimeout(() => nextRef.current?.(), fallbackMs);
    return () => window.clearTimeout(timer);
  }, [autoplayEnabled, blocked, activeIsVideo, videoStatus, config?.duration_seconds, index]);

  const handleVideoPlaying = () => setVideoStatus("playing");

  const handleVideoFailed = () => setVideoStatus("failed");

  const handleVideoEnded = () => {
    if (!autoplayEnabled || pendingTargetRef.current !== null) return;
    if (blocked) {
      pendingAdvanceRef.current = true;
      return;
    }
    next();
  };

  useEffect(() => {
    if (!autoplayEnabled) {
      pendingAdvanceRef.current = false;
      return;
    }
    if (
      !pendingAdvanceRef.current ||
      blocked ||
      pendingTargetRef.current !== null ||
      sheenActive
    ) {
      return;
    }
    pendingAdvanceRef.current = false;
    nextRef.current?.();
  }, [autoplayEnabled, blocked, sheenActive, index]);

  const handlePointerDown = (event) => {
    if (count < 2) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest?.("[data-carousel-dot]")) return;
    dragRef.current = { active: true, startX: event.clientX, moved: false };
    setDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* capture optionnelle */
    }
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.active) return;
    const delta = event.clientX - dragRef.current.startX;
    if (Math.abs(delta) > 6) dragRef.current.moved = true;
    setDragX(delta);
  };

  const endDrag = (event) => {
    if (!dragRef.current.active) return;
    const delta = event.clientX - dragRef.current.startX;
    dragRef.current.active = false;
    setDragging(false);
    setDragX(0);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* capture optionnelle */
    }
    if (Math.abs(delta) > 40) {
      if (delta < 0) next();
      else prev();
    }
    if (dragRef.current.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 400);
    }
  };

  const cancelDrag = (event) => {
    dragRef.current.active = false;
    setDragging(false);
    setDragX(0);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* capture optionnelle */
    }
  };

  const handleClickCapture = (event) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carrousel"
      className={`absolute inset-0 overflow-hidden select-none isolate ${className}`}
      style={{ touchAction: "pan-y", cursor: count > 1 ? (dragging ? "grabbing" : "grab") : "default" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={cancelDrag}
      onClickCapture={handleClickCapture}
    >
      <div
        className={`absolute inset-0 ${dragging ? "" : "transition-transform duration-300"}`}
        style={{ transform: dragX ? `translateX(${dragX * 0.18}px)` : undefined }}
      >
        {count > 0 ? (
          items.map((item, itemIndex) => {
            const active = itemIndex === index;
            return (
              <div
                key={item.id || item.url || itemIndex}
                className={`absolute inset-0 transition-opacity duration-700 motion-reduce:duration-200 ${active ? "opacity-100" : "opacity-0"}`}
                aria-hidden={!active}
              >
                <MediaLayer
                  media={item}
                  active={active}
                  visible={visible}
                  reduced={reduced}
                  alt={alt}
                  priority={priority}
                  loop={loopVideos}
                  onVideoPlaying={handleVideoPlaying}
                  onVideoEnded={handleVideoEnded}
                  onVideoFailed={handleVideoFailed}
                />
              </div>
            );
          })
        ) : (
          fallback
        )}
      </div>

      {overlay ? <div className="absolute inset-0 z-10 pointer-events-none">{overlay}</div> : null}

      {!reduced && sheenActive ? (
        <div key={sheenKey} aria-hidden="true" className="carousel-sheen z-20">
          <span className="carousel-sheen__beam" />
        </div>
      ) : null}

      {count > 1 ? (
        <div className="absolute bottom-2 left-0 right-0 z-30 flex justify-center gap-1.5 opacity-0 transition-opacity duration-200 pointer-events-none group-hover:opacity-100 focus-within:opacity-100 group-hover:pointer-events-auto focus-within:pointer-events-auto">
          {items.map((item, itemIndex) => (
            <button
              key={item.id || item.url || itemIndex}
              type="button"
              data-carousel-dot
              aria-label={`Slide ${itemIndex + 1}`}
              aria-current={itemIndex === index ? "true" : undefined}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                goTo(itemIndex);
              }}
              className={`pointer-events-auto h-1.5 rounded-full transition-all ${
                itemIndex === index ? "w-4 bg-white" : "w-1.5 bg-white/45 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}