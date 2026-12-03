import React from "react";
import { MessageCircle, Youtube } from "lucide-react";

/**
 * Official YouTube live chat embed for the current live: native emojis,
 * memberships and moderation. Signing in happens inside the embed itself.
 */
export default function YouTubeNativeChat({ videoId }) {
  const domain = typeof window !== "undefined" ? window.location.hostname : "";
  const src = `https://www.youtube.com/live_chat?v=${encodeURIComponent(videoId)}&embed_domain=${encodeURIComponent(domain)}&dark_theme=1`;

  return (
    <div className="flex flex-col h-full border border-border rounded-xl bg-card overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center gap-2">
        <MessageCircle className="w-4 h-4 text-muted-foreground" />
        <span className="font-semibold text-sm">Chat en direct</span>
        <span className="flex items-center gap-1 text-[10px] font-bold text-[#FF0000]">
          <Youtube className="w-3 h-3" /> YouTube
        </span>
        <span className="ml-auto flex items-center gap-1 text-[10px] text-green-400 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> LIVE
        </span>
      </div>
      <iframe
        key={videoId}
        title="Chat en direct YouTube"
        src={src}
        className="flex-1 w-full min-h-0 border-0"
        loading="lazy"
        allow="clipboard-write; autoplay"
      />
    </div>
  );
}
