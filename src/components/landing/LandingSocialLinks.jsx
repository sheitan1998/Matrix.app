import { MessageCircle, Music2, Twitter, Youtube } from "lucide-react";

const SOCIAL_LINKS = [
  {
    label: "TikTok officiel de MATRIX",
    href: "https://www.tiktok.com/@matrixhub.app",
    icon: Music2,
  },
  {
    label: "Chaîne YouTube officielle de MATRIX",
    href: "https://www.youtube.com/@MATRIX-HUB-x2z",
    icon: Youtube,
  },
  {
    label: "Compte X officiel de MATRIX",
    href: "https://x.com/Matrixhuboff",
    icon: Twitter,
  },
  {
    label: "Serveur Discord officiel de MATRIX",
    href: "https://discord.gg/bVjCUz89MC",
    icon: MessageCircle,
  },
];

export default function LandingSocialLinks({ className = "" }) {
  return (
    <nav
      aria-label="Réseaux sociaux officiels MATRIX"
      className={`flex flex-wrap items-center justify-center gap-2 sm:gap-3${className ? ` ${className}` : ""}`}
    >
      {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="tap-sm flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/20 bg-white/[0.04] text-white/60 backdrop-blur-md transition hover:border-purple-400/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400/60"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}