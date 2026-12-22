import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ZoomIn, ZoomOut, RotateCcw, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

const MIN_SCALE = 1;
const MAX_SCALE = 3;
const MIN_OUTPUT_SIZE = 256;
const MAX_OUTPUT_SIZE = 1024;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * ImageCropModal
 * Recadrage avec zoom / déplacement (souris, tactile et pincement).
 * Le rendu final est calculé avec exactement le même cadrage que l'aperçu.
 */
export default function ImageCropModal({
  file,
  aspect = 1,
  outputSize = 512,
  fileNamePrefix = "avatar",
  onCrop,
  onClose,
}) {
  const isAvatar = Math.abs(Number(aspect) - 1) < 0.01;
  const [imageUrl, setImageUrl] = useState(null);
  const [natural, setNatural] = useState({ w: 0, h: 0 });
  const [container, setContainer] = useState({ w: 0, h: 0 });
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const pointersRef = useRef(new Map());
  const dragRef = useRef(null);
  const pinchRef = useRef(null);

  useEffect(() => {
    if (!file) return undefined;
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setNatural({ w: 0, h: 0 });
    setScale(1);
    setPos({ x: 0, y: 0 });
    const image = new Image();
    image.onload = () => {
      setNatural({ w: image.naturalWidth || 0, h: image.naturalHeight || 0 });
    };
    image.onerror = () => {
      toast.error("Impossible de lire cette image.");
      onClose?.();
    };
    image.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return undefined;
    const measure = () => {
      const w = element.clientWidth || 0;
      const h = element.clientHeight || 0;
      if (w && h) {
        setContainer((current) => (current.w === w && current.h === h ? current : { w, h }));
      }
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [aspect, imageUrl]);

  const base = useMemo(() => {
    if (!natural.w || !natural.h || !container.w || !container.h) return { w: 0, h: 0 };
    const cover = Math.max(container.w / natural.w, container.h / natural.h);
    return { w: natural.w * cover, h: natural.h * cover };
  }, [natural.w, natural.h, container.w, container.h]);

  const clampPosition = (next, nextScale = scale) => {
    if (!base.w || !base.h || !container.w || !container.h) return next;
    const maxX = Math.max(0, (base.w * nextScale - container.w) / 2);
    const maxY = Math.max(0, (base.h * nextScale - container.h) / 2);
    return {
      x: clamp(next.x, -maxX, maxX),
      y: clamp(next.y, -maxY, maxY),
    };
  };

  useEffect(() => {
    setPos((current) => clampPosition(current, scale));
  }, [base.w, base.h, container.w, container.h, scale]);

  const applyScale = (next) => {
    const value = clamp(Number(next) || MIN_SCALE, MIN_SCALE, MAX_SCALE);
    setScale(value);
    setPos((current) => clampPosition(current, value));
  };

  const reset = () => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      /* capture optionnelle */
    }
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointersRef.current.size === 1) {
      dragRef.current = { x: event.clientX - pos.x, y: event.clientY - pos.y };
      pinchRef.current = null;
      setDragging(true);
    } else if (pointersRef.current.size === 2) {
      const [a, b] = [...pointersRef.current.values()];
      pinchRef.current = {
        distance: Math.hypot(a.x - b.x, a.y - b.y),
        scale,
      };
      dragRef.current = null;
      setDragging(false);
    }
  };

  const handlePointerMove = (event) => {
    if (!pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size >= 2 && pinchRef.current) {
      const [a, b] = [...pointersRef.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchRef.current.distance > 0) {
        applyScale(pinchRef.current.scale * (distance / pinchRef.current.distance));
      }
      return;
    }

    if (!dragRef.current) return;
    const next = {
      x: event.clientX - dragRef.current.x,
      y: event.clientY - dragRef.current.y,
    };
    setPos(clampPosition(next, scale));
  };

  const endPointer = (event) => {
    pointersRef.current.delete(event.pointerId);
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    } catch {
      /* capture optionnelle */
    }
    if (pointersRef.current.size === 0) {
      dragRef.current = null;
      pinchRef.current = null;
      setDragging(false);
    } else if (pointersRef.current.size === 1) {
      const [point] = [...pointersRef.current.values()];
      dragRef.current = { x: point.x - pos.x, y: point.y - pos.y };
      pinchRef.current = null;
      setDragging(true);
    }
  };

  const generateCroppedFile = () =>
    new Promise((resolve, reject) => {
      if (!imgRef.current || !natural.w || !natural.h || !container.w || !container.h) {
        reject(new Error("L'image n'est pas encore prête."));
        return;
      }
      const size = clamp(Math.round(Number(outputSize) || 512), MIN_OUTPUT_SIZE, MAX_OUTPUT_SIZE);
      const width = size;
      const height = Math.max(1, Math.round(size / Math.max(0.01, aspect)));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Le navigateur ne peut pas préparer l'image."));
        return;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#1a1a2e";
      ctx.fillRect(0, 0, width, height);

      const displayW = base.w * scale;
      const displayH = base.h * scale;
      const imageLeft = container.w / 2 - displayW / 2 + pos.x;
      const imageTop = container.h / 2 - displayH / 2 + pos.y;

      const srcX = clamp((-imageLeft / displayW) * natural.w, 0, natural.w);
      const srcY = clamp((-imageTop / displayH) * natural.h, 0, natural.h);
      const srcW = clamp((container.w / displayW) * natural.w, 0, natural.w - srcX);
      const srcH = clamp((container.h / displayH) * natural.h, 0, natural.h - srcY);

      if (!(srcW > 0) || !(srcH > 0)) {
        reject(new Error("La zone de recadrage est invalide."));
        return;
      }

      try {
        ctx.drawImage(imgRef.current, srcX, srcY, srcW, srcH, 0, 0, width, height);
      } catch {
        reject(new Error("Impossible de recadrer cette image."));
        return;
      }

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("Impossible de générer l'image recadrée."));
            return;
          }
          const mime = blob.type || "image/webp";
          const ext = mime === "image/webp" ? "webp" : mime === "image/jpeg" ? "jpg" : "png";
          const safePrefix = String(fileNamePrefix || "avatar").replace(/[^\w.-]+/g, "-");
          const name = `${safePrefix}-${Date.now()}.${ext}`;
          resolve(new File([blob], name, { type: mime }));
        },
        "image/webp",
        0.85
      );
    });

  const handleConfirm = async () => {
    if (processing) return;
    setProcessing(true);
    let croppedFile;
    try {
      croppedFile = await generateCroppedFile();
    } catch (error) {
      toast.error(error?.message || "Impossible de préparer l'image.");
      setProcessing(false);
      return;
    }
    try {
      await onCrop?.(croppedFile);
    } catch {
      // L'upload affiche déjà son propre message d'erreur.
      setProcessing(false);
    }
  };

  if (!imageUrl) return null;

  const zoomPercent = Math.round(scale * 100);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={() => {
        if (!processing) onClose?.();
      }}
    >
      <div
        className="w-full max-w-sm rounded-3xl p-5"
        style={{ background: "#13101a", border: "1px solid rgba(168,85,247,0.3)" }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black text-white">Ajuster l'image</h3>
          <button
            type="button"
            onClick={onClose}
            disabled={processing}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white tap-sm disabled:opacity-40"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          ref={containerRef}
          className={`relative mx-auto overflow-hidden select-none ${dragging ? "cursor-grabbing" : "cursor-move"}`}
          style={{
            width: "100%",
            maxWidth: 300,
            aspectRatio: isAvatar ? "1 / 1" : `${aspect} / 1`,
            borderRadius: isAvatar ? "50%" : "16px",
            background: "rgba(0,0,0,0.4)",
            touchAction: "none",
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
        >
          <img
            ref={imgRef}
            src={imageUrl}
            alt=""
            draggable={false}
            className="absolute select-none pointer-events-none"
            style={{
              width: base.w || "auto",
              height: base.h || "auto",
              maxWidth: "none",
              maxHeight: "none",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
              transformOrigin: "center center",
              willChange: "transform",
              transition: "none",
            }}
          />
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
                backgroundSize: "33.33% 33.33%",
              }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4">
          <button
            type="button"
            onClick={() => applyScale(scale - 0.1)}
            disabled={processing}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white tap-sm disabled:opacity-40"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <input
            type="range"
            min={MIN_SCALE}
            max={MAX_SCALE}
            step="0.01"
            value={scale}
            disabled={processing}
            onChange={(event) => applyScale(parseFloat(event.target.value))}
            className="flex-1 accent-purple-500"
            aria-label="Zoom de l'image"
          />
          <button
            type="button"
            onClick={() => applyScale(scale + 0.1)}
            disabled={processing}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white tap-sm disabled:opacity-40"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={reset}
            disabled={processing}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white/60 tap-sm disabled:opacity-40"
            style={{ background: "rgba(255,255,255,0.05)" }}
            title="Réinitialiser"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-white/40">
          <span>Zoom {zoomPercent}%</span>
          <span>
            X {Math.round(pos.x)} · Y {Math.round(pos.y)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          disabled={processing}
          className="w-full mt-4 py-2.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition hover:opacity-90 disabled:opacity-60"
          style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)" }}
        >
          {processing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Enregistrement...
            </>
          ) : (
            <>
              <Check className="w-4 h-4" /> Valider
            </>
          )}
        </button>
      </div>
    </div>,
    document.body
  );
}