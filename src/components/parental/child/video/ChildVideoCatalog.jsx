import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import { CHILD_VIDEO_RUBRIQUES, CHILD_VIDEOS, getChildVideoRubrique } from "@/lib/childVideoCatalog";
import ChildVideoCard from "@/components/parental/child/video/ChildVideoCard";
import ChildVideoPlayer from "@/components/parental/child/video/ChildVideoPlayer";
import ChildVideoEndScreen from "@/components/parental/child/video/ChildVideoEndScreen";
import ChildVideoParentNote from "@/components/parental/child/video/ChildVideoParentNote";

export default function ChildVideoCatalog({ categoryId = "comptines" }) {
  const rubrique = getChildVideoRubrique(categoryId);
  const items = CHILD_VIDEOS[rubrique.id] || [];
  const [selectedId, setSelectedId] = useState(null);
  const [ended, setEnded] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const selected = items.find((item) => item.id === selectedId) || null;

  const openVideo = (item) => {
    setSelectedId(item.id);
    setEnded(false);
    setPlayKey((value) => value + 1);
  };

  const backToList = () => {
    setSelectedId(null);
    setEnded(false);
  };

  const replay = () => {
    setEnded(false);
    setPlayKey((value) => value + 1);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {CHILD_VIDEO_RUBRIQUES.map((value) => {
          const active = value.id === rubrique.id;
          return (
            <Link
              key={value.id}
              to={`/enfant/0-3/${value.id}`}
              aria-current={active ? "page" : undefined}
              className={`inline-flex items-center gap-1.5 rounded-2xl border px-3 py-2 text-xs font-black transition ${
                active
                  ? "border-[#F2B880] bg-[#3B2A4A] text-[#FFF6E6]"
                  : "border-[#F2B880]/30 bg-[#FFF6E6] text-[#3B2A4A] hover:border-[#F2B880]"
              }`}
            >
              <span aria-hidden="true">{value.emoji}</span>
              {value.label}
            </Link>
          );
        })}
      </div>

      {selected ? (
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={backToList}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#F2B880]/40 bg-[#FFF6E6] px-3 py-2 text-xs font-black text-[#3B2A4A] transition hover:-translate-y-0.5 hover:border-[#F2B880]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Retour à la liste
            </button>
            <span className="rounded-full border border-[#F8F1E5]/15 bg-[#F8F1E5]/5 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#F8F1E5]/60">
              {rubrique.label}
            </span>
          </div>

          <div className="mt-3">
            <h2 className="text-lg font-black leading-snug text-[#FFF6E6] sm:text-xl">{selected.title}</h2>
            <p className="mt-0.5 text-xs font-bold text-[#F8F1E5]/55">{selected.duration}</p>
          </div>

          <div className="mt-3">
            {ended ? (
              <ChildVideoEndScreen title={selected.title} onReplay={replay} onBack={backToList} />
            ) : (
              <ChildVideoPlayer
                key={`${selected.id}-${playKey}`}
                item={selected}
                onEnded={() => setEnded(true)}
                onBack={backToList}
              />
            )}
          </div>

          <ChildVideoParentNote />
        </div>
      ) : (
        <div className="mt-4">
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#F8F1E5]/65">
            <Sparkles className="h-3.5 w-3.5 text-[#F2B880]" aria-hidden="true" />
            Choisis une vidéo, puis appuie sur ▶.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <ChildVideoCard key={item.id} item={item} onPlay={openVideo} />
            ))}
          </div>
          <ChildVideoParentNote />
        </div>
      )}
    </div>
  );
}