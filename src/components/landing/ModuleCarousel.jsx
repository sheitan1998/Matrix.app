import React, { useEffect, useRef, useState } from "react";
import usePrefersReducedMotion from "@/hooks/usePrefersReducedMotion";
import { isVideoMedia, mediaStyle } from "@/lib/homeCarousel";

function MediaLayer({ media, active, visible, reduced, alt, priority }) {
  const videoRef = useRef(null);
  const video = isVideoMedia(media);
  const animated = !video && active && media?.ken_burns !== false && !reduced;

  useEffect(() => {
    if (!video || !videoRef.current) return;
    const element = videoRef.current;
    if (active && visible && !reduced) {
      element.play().catch(() => {});
    } else {
      try {
        element.pause();
        element.currentTime = 0;
      } catch {
        /* le media peut ne pas être prêt */
      }
    }
  }, [active, visible, reduced, video, media?.url]);

  const style = mediaStyle(media);

  if (video) {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${animated ? "carousel-ken-burns" : ""}`}>
        <video
          ref={videoRef}
          src={media.url}
          muted
          loop
          playsInline
          preload={active && visible ? "metadata" : "none"}
          style={style}
          className="h-full w-full pointer-events-none"
          aria-hidden="true"
          draggable={false}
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
  const rootRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, moved: false });
  const suppressClickRef = useRef(false);
  const reduced = usePrefersReducedMotion();
  const itemSignature = items.map((item) => item.id || item.url).join("|");

  useEffect(() => {
    setIndex(0);
  }, [itemSignature]);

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

  useEffect(() => {
    if (count < 2 || reduced || config?.autoplay === false || hovered || dragging || !visible || paused) {
      return undefined;
    }
    const duration = Math.max(3, Number(config?.duration_seconds) || 8) * 1000;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % count),
      duration
    );
    return () => window.clearInterval(timer);
  }, [count, reduced, config?.autoplay, config?.duration_seconds, hovered, dragging, visible, paused]);

  const goTo = (nextIndex) => {
    if (!count) return;
    setIndex(((nextIndex % count) + count) % count);
  };
  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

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
      className={`absolute inset-0 overflow-hidden select-none ${className}`}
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
                className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                aria-hidden={!active}
              >
                <MediaLayer
                  media={item}
                  active={active}
                  visible={visible}
                  reduced={reduced}
                  alt={alt}
                  priority={priority}
                />
              </div>
            );
          })
        ) : (
          fallback
        )}
      </div>

      {overlay ? <div className="absolute inset-0 z-10 pointer-events-none">{overlay}</div> : null}

      {count > 1 ? (
        <div className="absolute bottom-2 left-0 right-0 z-20 flex justify-center gap-1.5 opacity-0 transition-opacity duration-200 pointer-events-none group-hover:opacity-100 focus-within:opacity-100 group-hover:pointer-events-auto focus-within:pointer-events-auto">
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