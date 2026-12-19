import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ModuleCarousel from "@/components/landing/ModuleCarousel";

export default function PlatformCard({ item, compact = false, stretch = false, latest, showLatest = false, onClick, carousel }) {
  const Icon = item.Icon;
  const color = item.color;
  const box = compact ? "w-10 h-10" : "w-11 h-11";
  const media = carousel?.media || [];
  const hasBgMedia = !item.bannerUrl && media.length > 0;
  const [hovered, setHovered] = useState(false);

  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (onClick) {
      event.preventDefault();
      onClick(event);
    }
  };

  return (
    <motion.a
      href={item.path}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`platform-card module-neon relative w-full rounded-2xl overflow-hidden text-left group ${item.bannerUrl ? "flex flex-col" : "flex items-center"} ${item.bannerUrl ? "" : compact ? "gap-3 p-3.5 min-h-[78px]" : "gap-4 p-4 min-h-[86px]"} ${stretch ? "h-full" : ""}`}
      style={{ background: "hsl(var(--card))" }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-1.5 z-10 pointer-events-none" style={{ background: color, boxShadow: "0 0 10px var(--module-glow-strong, transparent)" }} />

      {item.bannerUrl && (
        <div className="relative w-full h-24 sm:h-28 overflow-hidden bg-black">
          <ModuleCarousel
            media={media}
            config={carousel?.config}
            alt={item.label}
            priority
            paused={hovered}
            fallback={
              <img
                src={item.bannerUrl}
                alt={item.label}
                loading="eager"
                fetchPriority="high"
                style={{ objectPosition: item.bannerPosition || "50% 50%" }}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            }
            overlay={<div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />}
          />
        </div>
      )}

      {hasBgMedia && (
        <ModuleCarousel
          media={media}
          config={carousel?.config}
          alt={item.label}
          paused={hovered}
          overlay={<div aria-hidden="true" className="absolute inset-0 bg-black/60" />}
        />
      )}

      {item.bannerUrl ? (
        <div className={`relative z-10 flex items-center w-full min-w-0 ${compact ? "gap-3 px-3 py-2" : "gap-4 p-4"}`}>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-black text-foreground">{item.label}</div>
            <p className="text-xs leading-snug text-foreground/70 line-clamp-1">{item.desc}</p>
          </div>
          <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" style={{ color }} />
        </div>
      ) : null}

      {item.bannerUrl ? null : item.logoUrl ? (
        <img
          src={item.logoUrl}
          alt={item.label}
          loading="eager"
          fetchPriority="high"
          className={`${box} relative z-10 rounded-full object-cover shrink-0 transition-transform group-hover:scale-110 ${hasBgMedia ? "pointer-events-none" : ""}`}
          style={{ border: `1.5px solid ${color}66`, boxShadow: "0 0 14px var(--module-glow, transparent)" }}
        />
      ) : item.iconUrl ? (
        <img src={item.iconUrl} alt={item.label} loading="eager" fetchPriority="high" style={{ height: compact ? 24 : 28, width: "auto" }} className={`relative z-10 shrink-0 ${hasBgMedia ? "pointer-events-none" : ""}`} />
      ) : Icon ? (
        <div
          className={`${box} relative z-10 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${hasBgMedia ? "pointer-events-none" : ""}`}
          style={{
            background: `linear-gradient(135deg, ${color}55, rgba(10,5,15,0.6))`,
            border: `1.5px solid ${color}99`,
            boxShadow: "0 0 16px var(--module-glow-strong, transparent), inset 0 0 12px var(--module-glow-inner, transparent)",
          }}
        >
          <Icon className={compact ? "w-4 h-4" : "w-5 h-5"} style={{ color: "#f5d0fe", filter: "drop-shadow(0 0 6px var(--module-glow-strong, transparent))" }} />
        </div>
      ) : (
        <div className={`${box} relative z-10 rounded-xl flex items-center justify-center shrink-0 ${hasBgMedia ? "pointer-events-none" : ""}`} style={{ background: `${color}1a`, boxShadow: "0 0 15px var(--module-glow, transparent)" }}>
          <span className="text-lg font-black" style={{ color }}>{item.label.charAt(0)}</span>
        </div>
      )}

      {!item.bannerUrl && (
      <div className={`relative z-10 flex-1 min-w-0 ${hasBgMedia ? "pointer-events-none" : ""}`}>
        <div className={`${compact ? "text-sm" : "text-base"} font-black ${hasBgMedia ? "text-white" : "text-foreground"}`} style={hasBgMedia ? { color: "#fff" } : undefined}>{item.label}</div>
        <p className={`leading-relaxed line-clamp-2 ${compact ? "text-xs" : "text-xs"} ${hasBgMedia ? "text-white/80" : "text-foreground/70"}`} style={hasBgMedia ? { color: "rgba(255,255,255,0.8)" } : undefined}>{item.desc}</p>
        {showLatest && (
          <p className={`mt-1 text-xs truncate ${hasBgMedia ? "text-white/75" : "text-foreground/70"}`} style={hasBgMedia ? { color: "rgba(255,255,255,0.75)" } : undefined}>
            Dernier inscrit :{" "}
            {latest === undefined ? (
              <span className={hasBgMedia ? "text-white/50" : "text-foreground/50"} style={hasBgMedia ? { color: "rgba(255,255,255,0.5)" } : undefined}>chargement…</span>
            ) : latest ? (
              <span className="font-bold" style={{ color: hasBgMedia ? "#fff" : color }}>{latest}</span>
            ) : (
              <span className={hasBgMedia ? "text-white/50" : "text-foreground/50"} style={hasBgMedia ? { color: "rgba(255,255,255,0.5)" } : undefined}>Aucun inscrit pour le moment</span>
            )}
          </p>
        )}
      </div>
      )}
      {!item.bannerUrl && (
      <ArrowRight
        className={`${compact ? "w-4 h-4" : "w-5 h-5"} relative z-10 shrink-0 transition-transform group-hover:translate-x-1 ${hasBgMedia ? "pointer-events-none" : ""}`}
        style={{ color: hasBgMedia ? "#fff" : color }}
      />
      )}
    </motion.a>
  );
}