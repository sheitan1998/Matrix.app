import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ExternalLink, Eye, Trophy, Pencil, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { base44 } from "@/api/base44Client";
import CreatorVoteModal from "./CreatorVoteModal";
import SnapchatChannelActions from "./SnapchatChannelActions";
import { CREATOR_PLATFORMS } from "./CreatorPlatformCards";
import { resolveCreatorVisuals } from "@/lib/creatorDefaults";
import { serverTags, TAG_CHIP_CLASS, tagChipStyle } from "@/lib/serverTags";

export default function CreatorChannelCard({ creator, rank, user, onVote, onEdit, onDelete, onTagClick }) {
  const [voteStatus, setVoteStatus] = useState({ canVote: true, remaining: null });
  const [showVoteModal, setShowVoteModal] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const creatorTags = serverTags(creator);

  const platform = CREATOR_PLATFORMS[creator.platform] || CREATOR_PLATFORMS.youtube;
  const PlatformIcon = platform.icon;
  const accent = platform.color;
  const visuals = resolveCreatorVisuals(creator);
  const canEdit = !!user && (user.email === creator.owner_email || user.role === "admin");

  useEffect(() => {
    let active = true;
    base44.functions.
    invoke("creatorSearch", { action: "getVoteStatus", creatorId: creator.id }).
    then((res) => {
      if (active && res.data) {
        setVoteStatus({ canVote: res.data.canVote, remaining: res.data.remainingTime });
      }
    }).
    catch(() => {});
    return () => {active = false;};
  }, [creator.id]);

  useEffect(() => {
    if (voteStatus.canVote) return;
    const timer = setInterval(() => {
      setVoteStatus((prev) => {
        if (prev.canVote || !prev.remaining) return prev;
        let { h, m, s } = prev.remaining;
        s--;
        if (s < 0) {s = 59;m--;}
        if (m < 0) {m = 59;h--;}
        if (h < 0) return { canVote: true, remaining: null };
        return { canVote: false, remaining: { h, m, s } };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [voteStatus.canVote]);

  const fmt = (n) => String(n).padStart(2, "0");
  const rankStyle = rank && rank <= 3;

  return (
    <>
      <div
        className="perf-card relative rounded-xl overflow-hidden flex flex-col transition hover:-translate-y-0.5"
        style={{
          background: "rgba(18,9,28,0.92)",
          border: `1px solid ${accent}45`,
          boxShadow: `0 0 18px ${accent}20, inset 0 0 26px ${accent}10`
        }}>
        
        {/* Bannière nette en haut de la carte */}
        <div className="relative h-24 shrink-0 overflow-hidden">
          {visuals.banner_url ?
          <img
            src={visuals.banner_url}
            alt={`Bannière de ${creator.name}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: "center" }} /> :


          <div
            className="w-full h-full"
            style={{ background: `linear-gradient(135deg, ${accent}88 0%, #1a0a2e 80%)` }}>
            
              <div
              className="w-full h-full opacity-30"
              style={{
                backgroundImage: `linear-gradient(${accent}55 1px, transparent 1px), linear-gradient(90deg, ${accent}55 1px, transparent 1px)`,
                backgroundSize: "22px 22px"
              }} />
            
            </div>
          }

          {/* Dégradé uniquement en bas, pour fondre la bannière dans la carte */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(180deg, rgba(10,5,15,0) 45%, rgba(10,5,15,0.92) 100%)" }} />
          

          <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 px-3 pt-2.5">
            <span
              className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider"
              style={{ background: "rgba(10,5,15,0.65)", color: accent, border: `1px solid ${accent}66` }}>
              
              <PlatformIcon className="w-3 h-3" style={{ filter: `drop-shadow(0 0 4px ${accent}aa)` }} />
              {platform.label}
            </span>
            <div className="ml-auto flex items-center gap-1">
              {rankStyle &&
              <span
                className="flex items-center gap-0.5 text-[9px] font-black px-1.5 py-0.5 rounded"
                style={{ color: "#fbbf24", background: "rgba(10,5,15,0.65)", border: "1px solid rgba(251,191,36,0.35)" }}>
                
                  <Trophy className="w-2.5 h-2.5" />#{rank}
                </span>
              }
              {canEdit &&
              <button
                onClick={() => onEdit?.(creator)}
                title="Modifier ma chaîne"
                className="w-7 h-7 rounded-lg flex items-center justify-center transition hover:bg-white/15 tap-sm"
                style={{ background: "rgba(10,5,15,0.65)", border: "1px solid rgba(255,255,255,0.18)", color: "#fff" }}>
                
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              }
              {canEdit &&
              <button
                onClick={() => onDelete?.(creator)}
                title="Supprimer cette annonce"
                className="w-7 h-7 rounded-lg flex items-center justify-center transition hover:bg-red-500/30 tap-sm"
                style={{ background: "rgba(10,5,15,0.65)", border: "1px solid rgba(239,68,68,0.45)", color: "#f87171" }}>
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              }
            </div>
          </div>
        </div>

        {/* Logo + identité */}
        <div className="relative z-10 flex items-start gap-2.5 px-3 -mt-7">
          <div
            className="w-16 h-16 rounded-xl overflow-hidden flex items-center justify-center text-xl font-black text-white shrink-0"
            style={{
              background: `linear-gradient(135deg, ${accent}, #1a0a2e)`,
              border: `2px solid ${accent}`,
              boxShadow: `0 0 0 2px rgba(10,5,15,0.85), 0 0 14px ${accent}cc, 0 0 30px ${accent}55`
            }}>
            
            {visuals.avatar_url ?
            <img src={visuals.avatar_url} alt={creator.name} loading="lazy" decoding="async" className="w-full h-full object-cover" /> :

            creator.name?.[0]?.toUpperCase() || "C"
            }
          </div>

          <div className="flex-1 min-w-0 pt-7">
            <Link
              to={`/createur/${creator.slug || creator.id}`}
              className="text-sm font-black text-white truncate block hover:text-purple-300 transition">
              {creator.name}
            </Link>
            {creator.platform === "snapchat" && (
              <SnapchatChannelActions creator={creator} accent={accent} />
            )}
          </div>
        </div>

        {creator.platform !== "snapchat" && creator.channel_url && (
          <a
            href={creator.channel_url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 mx-3 mt-2 h-11 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider transition hover:brightness-110 tap-sm"
            style={{
              background: `linear-gradient(135deg, ${accent}, ${accent}bb)`,
              color: "#fff",
              border: `1px solid ${accent}`,
              boxShadow: `0 0 16px ${accent}55`
            }}>
            <ExternalLink className="w-4 h-4" />
            Voir la chaîne
          </a>
        )}

        <Link
          to={`/createur/${creator.slug || creator.id}`}
          className="relative z-10 mx-3 mt-2 h-8 rounded-lg flex items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-wider transition hover:brightness-110 tap-sm"
          style={{ background: `${accent}15`, color: accent, border: `1px solid ${accent}45` }}>
          <Eye className="w-3.5 h-3.5" />
          Voir l'affiche
        </Link>

        {creator.description &&
        <div className="relative z-10 px-3 pt-2 pb-2">
          <p className={`text-[11px] leading-relaxed text-white/50 ${expanded ? "" : "line-clamp-2"}`}>
            {creator.description}
          </p>
          {creator.description.length > 110 && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="mt-1 inline-flex items-center gap-0.5 text-[9px] font-bold transition hover:opacity-80 tap-sm"
              style={{ color: accent }}>
              {expanded ? <>Voir moins <ChevronUp className="w-2.5 h-2.5" /></> : <>Voir plus <ChevronDown className="w-2.5 h-2.5" /></>}
            </button>
          )}
        </div>
        }

        {creatorTags.length > 0 &&
        <div className="relative z-10 px-3 pb-2 flex flex-wrap gap-1">
          {creatorTags.map((tag) =>
          <button
            key={tag}
            type="button"
            onClick={() => onTagClick?.(tag)}
            title={`Filtrer les créateurs avec l'étiquette ${tag}`}
            className={TAG_CHIP_CLASS}
            style={tagChipStyle(tag)}>
            #{tag}
          </button>
          )}
        </div>
        }

        <div
          className="relative z-10 mt-auto px-3 py-2.5 flex items-center gap-2"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          
          <div className="flex items-center gap-1 text-[10px] font-black" style={{ color: accent }}>
            <ArrowUp className="w-3 h-3" />
            {creator.votes_month || 0}
            <span className="font-medium text-white/30">/ mois</span>
          </div>
          <span className="text-[9px] text-white/30">{creator.votes || 0} total</span>

          <button
            onClick={() => voteStatus.canVote && setShowVoteModal(true)}
            disabled={!voteStatus.canVote}
            className="ml-auto h-8 px-2.5 rounded-lg text-[10px] font-black uppercase tracking-wider tabular-nums transition tap-sm"
            style={{
              background: voteStatus.canVote ? `linear-gradient(135deg, ${accent}, ${accent}99)` : "rgba(255,255,255,0.05)",
              color: voteStatus.canVote ? "#fff" : "rgba(255,255,255,0.35)",
              border: `1px solid ${voteStatus.canVote ? `${accent}88` : "rgba(255,255,255,0.08)"}`,
              boxShadow: voteStatus.canVote ? `0 0 12px ${accent}40` : "none"
            }}>
            
            {voteStatus.canVote ?
            "Voter" :
            `${fmt(voteStatus.remaining?.h || 0)}:${fmt(voteStatus.remaining?.m || 0)}:${fmt(voteStatus.remaining?.s || 0)}`}
          </button>
        </div>
      </div>

      {showVoteModal &&
      <CreatorVoteModal
        creator={creator}
        voteStatus={voteStatus}
        onClose={() => setShowVoteModal(false)}
        onVoted={(data) => {
          setVoteStatus({
            canVote: false,
            remaining: { h: 1, m: 59, s: 59 }
          });
          onVote?.(creator.id, data);
        }} />

      }
    </>);

}