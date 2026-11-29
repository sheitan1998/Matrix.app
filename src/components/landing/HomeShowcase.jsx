import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Crown, Gamepad2, GraduationCap, Server, Twitch, Youtube } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { fetchAllServers } from "@/lib/serverDirectory";
import { serverCategoryList } from "@/lib/serverCategories";
import { resolveCreatorVisuals } from "@/lib/creatorDefaults";

const LOGO_BASE = "https://base44.app/api/apps/69e14a987a927963a9924d5a/files/mp/public/69e14a987a927963a9924d5a/";

const CARDS = [
{
  path: "/stream", label: "YouTube", Icon: Youtube, color: "#FF2D2D",
  desc: "Vidéos, lives et shorts. Crée ta chaîne et partage ton contenu.", cta: "Ouvrir YouTube",
  gradient: "linear-gradient(135deg, #3b0a0a 0%, #12091c 60%, #FF2D2D55 100%)"
},
{
  path: "/twitch", label: "Twitch", Icon: Twitch, color: "#9146FF",
  desc: "Streams en direct, clips, discussions et rencontres.", cta: "Ouvrir Twitch",
  gradient: "linear-gradient(135deg, #1e0b3d 0%, #12091c 60%, #9146FF66 100%)"
},
{
  path: "/nexus-game", label: "Nexus Game", Icon: Gamepad2, color: "#F59E0B", color2: "#8a4fff", badge: "18+",
  logoUrl: `${LOGO_BASE}9556b64f1_bc107644a_EmblmedorNexusGamefuturiste.png`,
  desc: "Roulette, machines à sous, blackjack et plus encore.", cta: "Jouer maintenant",
  gradient: "linear-gradient(135deg, #3a2406 0%, #12091c 55%, #8a4fff55 100%)"
},
{
  path: "/tuto-gaming", label: "Tuto Gaming Entraide", Icon: GraduationCap, color: "#10B981", color2: "#3B82F6",
  logoUrl: `${LOGO_BASE}8f647df05_0706208c7_EmblmenonTutosGamingunerquicklich.png`,
  desc: "Guides, astuces, entraide et base de connaissances pour tous les jeux.", cta: "Découvrir les guides",
  gradient: "linear-gradient(135deg, #062b21 0%, #0a1330 60%, #3B82F655 100%)"
}];


const timeOf = (item) => {
  const t = new Date(item?.created_date || item?.created_at || 0).getTime();
  return Number.isNaN(t) ? 0 : t;
};

const latestOf = (items) => {
  let best = null;
  for (const item of items || []) {
    if (!best || timeOf(item) > timeOf(best)) best = item;
  }
  return best;
};

function Visual({ card }) {
  const { Icon, color, logoUrl, gradient } = card;
  return (
    <div className="relative h-32 sm:h-36 overflow-hidden" style={{ background: gradient }}>
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 w-40 h-40 rounded-full blur-2xl opacity-60 transition-opacity group-hover:opacity-90"
        style={{ background: color }} />
      
      <Icon aria-hidden="true" className="absolute right-4 bottom-[-14px] w-28 h-28 opacity-15 -rotate-12" style={{ color: "#fff" }} />
      <div className="relative z-10 h-full flex items-center gap-4 px-5">
        {logoUrl ?
        <img
          src={logoUrl}
          alt=""
          loading="lazy"
          className="w-16 h-16 rounded-full object-cover shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ border: `2px solid ${color}aa`, boxShadow: `0 0 22px ${color}77` }} /> :


        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${color}30`, border: `2px solid ${color}aa`, boxShadow: `0 0 22px ${color}77` }}>
          
            <Icon className="w-8 h-8 text-white" style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
          </div>
        }
        <div className="min-w-0">
          <h3 className="text-lg sm:text-xl font-black text-white leading-tight" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>
            {card.label}
          </h3>
          {card.badge &&
          <span className="inline-block mt-1 text-[10px] font-black px-1.5 py-0.5 rounded bg-black/50 text-white border border-white/30">
              {card.badge}
            </span>
          }
        </div>
      </div>
    </div>);

}

const cardStyle = (color, color2) => ({
  background: "hsl(var(--card))",
  border: `1px solid ${color}55`,
  "--pc-glow": `${color}99`,
  "--pc-glow-strong": color,
  "--pc-glow-soft": `${color}42`,
  "--pc-glow-inner": `${(color2 || color)}14`,
  "--pc-border": `${color}55`,
  "--pc-border-hover": `${color}cc`
});

function ShowcaseCard({ card, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.07, duration: 0.45 }}
      className="h-full">
      
      <Link
        to={card.path}
        className="platform-card group relative flex flex-col h-full rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
        style={cardStyle(card.color, card.color2)}>
        
        <Visual card={card} />
        <div className="flex flex-col flex-1 p-4 gap-3">
          <p className="text-sm leading-relaxed text-foreground/70 flex-1">{card.desc}</p>
          <span className="inline-flex items-center gap-1.5 text-xs font-black" style={{ color: card.color }}>
            {card.cta} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>);

}

function LatestBadge({ loading, color, to, avatar, fallbackInitial, title, info, emptyText, label }) {
  const base = "flex items-center gap-3 rounded-xl p-3 min-h-[64px]";
  const style = { background: "hsl(var(--muted) / 0.6)", border: `1px solid ${color}55` };

  return (
    <div>
      <p className="text-[10px] font-black uppercase tracking-wider text-foreground/50 mb-1.5">{label}</p>
      {loading ?
      <div className={`${base} animate-pulse`} style={style} aria-busy="true">
          <div className="w-10 h-10 rounded-lg bg-foreground/10" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-2/3 rounded bg-foreground/10" />
            <div className="h-2.5 w-1/3 rounded bg-foreground/10" />
          </div>
        </div> :
      !title || !to ?
      <div className={base} style={style}>
          <p className="text-xs text-foreground/50">{emptyText}</p>
        </div> :

      <Link to={to} className={`${base} transition hover:brightness-110`} style={style}>
          <div
          className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center text-sm font-black text-white shrink-0"
          style={{ background: `linear-gradient(135deg, ${color}, #1a0a2e)` }}>
          
            {avatar ? <img src={avatar} alt="" loading="lazy" className="w-full h-full object-cover" /> : fallbackInitial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-black text-foreground truncate">{title}</p>
            {info && <p className="text-[11px] text-foreground/55 truncate">{info}</p>}
          </div>
          <span className="shrink-0 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider text-white" style={{ background: color }}>
            Nouveau
          </span>
        </Link>
      }
    </div>);

}

function CommunityCard({ index, path, label, desc, cta, color, Icon, gradient, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.07, duration: 0.45 }}
      className="platform-card group relative flex flex-col h-full rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
      style={cardStyle(color)}>
      
      <Link to={path} className="block" aria-label={label}>
        <div className="relative h-32 sm:h-36 overflow-hidden" style={{ background: gradient }}>
          <div aria-hidden="true" className="absolute -right-8 -top-8 w-40 h-40 rounded-full blur-2xl opacity-60 transition-opacity group-hover:opacity-90" style={{ background: color }} />
          <Icon aria-hidden="true" className="absolute right-4 bottom-[-14px] w-28 h-28 opacity-15 -rotate-12 text-white" />
          <div className="relative z-10 h-full flex items-center gap-4 px-5">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110" style={{ background: `${color}30`, border: `2px solid ${color}aa`, boxShadow: `0 0 22px ${color}77` }}>
              <Icon className="w-8 h-8 text-white" style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>{label}</h3>
          </div>
        </div>
      </Link>
      <div className="flex flex-col flex-1 p-4 gap-3">
        <p className="text-sm leading-relaxed text-foreground/70">{desc}</p>
        {children}
        <Link to={path} className="mt-auto inline-flex items-center gap-1.5 text-xs font-black" style={{ color }}>
          {cta} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>);

}

export default function HomeShowcase() {
  const [servers, setServers] = useState([]);
  const [creators, setCreators] = useState([]);
  const [loadingServers, setLoadingServers] = useState(true);
  const [loadingCreators, setLoadingCreators] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.resolve(fetchAllServers()).
    then((list) => {if (active) setServers(Array.isArray(list) ? list : []);}).
    catch(() => {}).
    finally(() => {if (active) setLoadingServers(false);});

    Promise.resolve(base44.entities.CreatorChannel.list("-created_date", 50)).
    then((res) => {if (active) setCreators(res?.items || (Array.isArray(res) ? res : []));}).
    catch(() => {}).
    finally(() => {if (active) setLoadingCreators(false);});
    return () => {active = false;};
  }, []);

  const latestServer = useMemo(() => latestOf(servers), [servers]);
  const latestCreator = useMemo(() => latestOf(creators), [creators]);

  const serverTarget = latestServer ? latestServer.slug || latestServer.id : null;
  const serverInfo = latestServer ?
  serverCategoryList(latestServer)[0]?.name || latestServer.category || latestServer.game || "" :
  "";
  const creatorVisuals = latestCreator ? resolveCreatorVisuals(latestCreator) : {};
  const creatorTarget = latestCreator ? latestCreator.slug || latestCreator.id : null;
  const creatorInfo = latestCreator?.platform ? latestCreator.platform.charAt(0).toUpperCase() + latestCreator.platform.slice(1) : "";

  return (
    <div className="space-y-6">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        aria-labelledby="home-hero-title"
        className="relative overflow-hidden rounded-3xl min-h-[260px] sm:min-h-[320px] flex items-center"
        style={{ border: "1px solid rgba(168,85,247,0.45)", boxShadow: "0 0 40px rgba(168,85,247,0.2)" }}>
        
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
            "radial-gradient(circle at 15% 20%, rgba(168,85,247,0.55), transparent 45%), radial-gradient(circle at 85% 80%, rgba(59,130,246,0.45), transparent 45%), radial-gradient(circle at 70% 15%, rgba(255,45,45,0.25), transparent 35%), #0a050f"
          }} />
        
        <div aria-hidden="true" className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(10,5,15,0.85) 0%, rgba(10,5,15,0.55) 60%, rgba(10,5,15,0.25) 100%)" }} />
        <div className="relative z-10 p-6 sm:p-10 max-w-3xl">
          <h2 id="home-hero-title" className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight" style={{ textShadow: "0 2px 12px rgba(0,0,0,0.7)" }}>
            Tout ton univers gaming et streaming au même endroit
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/80 max-w-xl">
            Découvre, crée, partage et fais grandir ta communauté au même endroit.
          </p>
          <Link
            to="/stream"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-black text-white transition-transform hover:scale-105 tap-sm"
            style={{ background: "linear-gradient(135deg, #a855f7, #6d28d9)", boxShadow: "0 0 24px rgba(168,85,247,0.6)" }}>
            
            <Compass className="w-4 h-4" /> Explorer Matrix
          </Link>
        </div>
      </motion.section>

      {/* Cards grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-stretch">
        {CARDS.map((card, i) => <ShowcaseCard key={card.path} card={card} index={i} />)}

        <CommunityCard
          index={4}
          path="/best-serveurs"
          label="Best Serveur"
          desc="Trouve des joueurs, recrute ou explore les meilleurs serveurs de jeu."
          cta="Voir Best Serveur"
          color="#8a4fff"
          Icon={Server}
          gradient="linear-gradient(135deg, #1e0b3d 0%, #12091c 55%, #8a4fff66 100%)">
          
          <LatestBadge
            label="Dernier inscrit"
            loading={loadingServers}
            color="#8a4fff"
            to={serverTarget ? `/servers/${serverTarget}` : null}
            avatar={latestServer?.logo_url || latestServer?.profile_image || latestServer?.server_icon}
            fallbackInitial={latestServer?.title?.[0]?.toUpperCase() || "S"}
            title={latestServer?.title}
            info={serverInfo}
            emptyText="Aucun serveur inscrit pour le moment." />
          
        </CommunityCard>

        <CommunityCard
          index={5}
          path="/best-creator"
          label="Best Creator"
          desc="Explore et vote pour les meilleurs créateurs de contenu."
          cta="Voir Best Creator"
          color="#a855f7"
          Icon={Crown}
          gradient="linear-gradient(135deg, #2a0b3d 0%, #12091c 55%, #f59e0b44 100%)">
          
          <LatestBadge
            label="Dernier inscrit"
            loading={loadingCreators}
            color="#a855f7"
            to={creatorTarget ? `/createur/${creatorTarget}` : null}
            avatar={creatorVisuals.avatar_url}
            fallbackInitial={latestCreator?.name?.[0]?.toUpperCase() || "C"}
            title={latestCreator?.name}
            info={creatorInfo}
            emptyText="Aucun créateur inscrit pour le moment." />
          
        </CommunityCard>
      </div>
    </div>);

}
