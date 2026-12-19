import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ModuleCarousel from "@/components/landing/ModuleCarousel";

const OVERLAY_GRADIENT =
  "linear-gradient(to top, rgba(6, 6, 12, 0.92), rgba(6, 6, 12, 0.45) 55%, transparent)";

export default function PlatformCard({ item, compact = false, onClick, carousel }) {
  const Icon = item.Icon;
  const color = item.color;
  const box = compact ? "w-10 h-10" : "w-11 h-11";
  const media = carousel?.media || [];
  const hideText =
    carousel?.config?.hide_text === true ||
    (item.hideTextByDefault === true && carousel?.config?.hide_text !== false);
  const [hovered, setHovered] = useState(false);

  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (onClick) {
      event.preventDefault();
      onClick(event);
    }
  };

  const fallback = item.bannerUrl ? (
    <img
      src={item.bannerUrl}
      alt={item.mediaAlt || item.label}
      loading="eager"
      fetchPriority="high"
      style={{ objectPosition: item.bannerPosition || "50% 50%" }}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
  ) : (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{ background: `linear-gradient(135deg, ${color}55, #0a050f 70%)` }}
    />
  );

  return (
    <motion.a
      href={item.path}
      aria-label={item.ariaLabel || item.label}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`platform-card module-neon relative block w-full rounded-2xl overflow-hidden text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${item.heightClass || "h-48"}`}
      style={{ background: "hsl(var(--card))" }}
    >
      <ModuleCarousel
        media={media}
        config={carousel?.config}
        alt={item.mediaAlt || item.label}
        priority={Boolean(item.bannerUrl)}
        paused={hovered}
        fallback={fallback}
        overlay={
          hideText ? null : (
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: OVERLAY_GRADIENT }}
            />
          )
        }
      />

      {!hideText && (
        <div className={`absolute inset-x-0 bottom-0 z-10 flex items-end min-w-0 pointer-events-none ${compact ? "gap-3 p-3.5" : "gap-4 p-4"}`}>
          {!item.bannerUrl &&
            (item.logoUrl ? (
              <img
                src={item.logoUrl}
                alt=""
                aria-hidden="true"
                loading="eager"
                fetchPriority="high"
                className={`${box} rounded-full object-cover shrink-0 transition-transform group-hover:scale-110`}
                style={{ border: `1.5px solid ${color}66`, boxShadow: "0 0 14px var(--module-glow, transparent)" }}
              />
            ) : item.iconUrl ? (
              <img
                src={item.iconUrl}
                alt=""
                aria-hidden="true"
                loading="eager"
                fetchPriority="high"
                style={{ height: compact ? 24 : 28, width: "auto" }}
                className="shrink-0"
              />
            ) : Icon ? (
              <div
                className={`${box} rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-110`}
                style={{
                  background: `linear-gradient(135deg, ${color}55, rgba(10,5,15,0.6))`,
                  border: `1.5px solid ${color}99`,
                  boxShadow: "0 0 16px var(--module-glow-strong, transparent), inset 0 0 12px var(--module-glow-inner, transparent)",
                }}
              >
                <Icon className={compact ? "w-4 h-4" : "w-5 h-5"} style={{ color: "#f5d0fe", filter: "drop-shadow(0 0 6px var(--module-glow-strong, transparent))" }} />
              </div>
            ) : (
              <div
                className={`${box} rounded-xl flex items-center justify-center shrink-0`}
                style={{ background: `${color}1a`, boxShadow: "0 0 15px var(--module-glow, transparent)" }}
              >
                <span className="text-lg font-black" style={{ color }}>{item.label.charAt(0)}</span>
              </div>
            ))}
          <div className="flex-1 min-w-0">
            <div className={`${compact ? "text-sm" : "text-base"} font-black truncate`} style={{ color: "#fff" }}>{item.label}</div>
            <p className="text-xs leading-snug line-clamp-2" style={{ color: "rgba(255,255,255,0.8)" }}>{item.desc}</p>
          </div>
          <ArrowRight
            className={`${compact ? "w-4 h-4" : "w-5 h-5"} shrink-0 transition-transform group-hover:translate-x-1`}
            style={{ color: "#fff" }}
            aria-hidden="true"
          />
        </div>
      )}
    </motion.a>
  );
}