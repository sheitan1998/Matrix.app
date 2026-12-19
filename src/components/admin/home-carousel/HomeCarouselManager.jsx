import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Image as ImageIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { describeRequestError } from "@/lib/requestError";
import {
  CAROUSEL_UNIVERSES,
  defaultCarouselDuration,
} from "@/lib/homeCarousel";
import CarouselUniverseConfig from "@/components/admin/home-carousel/CarouselUniverseConfig";
import CarouselUploader from "@/components/admin/home-carousel/CarouselUploader";
import CarouselMediaCard from "@/components/admin/home-carousel/CarouselMediaCard";

export default function HomeCarouselManager() {
  const [selectedUniverse, setSelectedUniverse] = useState("hero");
  const [media, setMedia] = useState([]);
  const [configs, setConfigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingConfig, setSavingConfig] = useState(false);
  const [loadErrors, setLoadErrors] = useState([]);

  const loadData = useCallback(async (silent = false) => {
    if (!silent) setLoading(true);
    const failures = [];
    try {
      const [mediaResult, configResult] = await Promise.allSettled([
        base44.entities.HomeCarouselMedia.list({ sort: "sort_order", limit: 500 }),
        base44.entities.HomeCarouselConfig.list({ limit: 100 }),
      ]);

      if (mediaResult.status === "fulfilled") {
        const value = mediaResult.value;
        setMedia(value?.items || value || []);
      } else {
        failures.push(describeRequestError(mediaResult.reason, "GET HomeCarouselMedia"));
      }

      if (configResult.status === "fulfilled") {
        const value = configResult.value;
        setConfigs(value?.items || value || []);
      } else {
        failures.push(describeRequestError(configResult.reason, "GET HomeCarouselConfig"));
      }

      setLoadErrors(failures);
      if (failures.length) {
        toast.error("Chargement des carrousels incomplet", {
          description: failures.join(" • "),
        });
      }
    } catch (error) {
      const detail = describeRequestError(
        error,
        "GET HomeCarouselMedia / HomeCarouselConfig"
      );
      setLoadErrors([detail]);
      toast.error("Chargement des carrousels échoué", { description: detail });
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const universeMeta =
    CAROUSEL_UNIVERSES.find((item) => item.key === selectedUniverse) || CAROUSEL_UNIVERSES[0];
  const config = configs.find((item) => item.universe === selectedUniverse) || null;

  const universeMedia = useMemo(
    () =>
      media
        .filter((item) => item.universe === selectedUniverse)
        .sort((left, right) => (Number(left.sort_order) || 0) - (Number(right.sort_order) || 0)),
    [media, selectedUniverse]
  );

  const handleConfigSave = async (draft) => {
    setSavingConfig(true);
    try {
      const payload = {
        universe: selectedUniverse,
        autoplay: Boolean(draft.autoplay),
        hide_text: Boolean(draft.hide_text),
        duration_seconds: Math.min(
          30,
          Math.max(3, Number(draft.duration_seconds) || defaultCarouselDuration(selectedUniverse))
        ),
        updated_at: new Date().toISOString(),
      };
      if (config?.id) {
        const updated = await base44.entities.HomeCarouselConfig.update(config.id, payload);
        setConfigs((prev) =>
          prev.map((item) => (item.id === config.id ? { ...item, ...updated } : item))
        );
      } else {
        const created = await base44.entities.HomeCarouselConfig.create(payload);
        if (created) setConfigs((prev) => [...prev, created]);
        else await loadData(true);
      }
      toast.success("Réglages du carrousel enregistrés.");
    } catch (error) {
      toast.error("Impossible d'enregistrer les réglages.", {
        description: describeRequestError(
          error,
          config?.id ? `PATCH HomeCarouselConfig/${config.id}` : "POST HomeCarouselConfig"
        ),
      });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleUploaded = async (items) => {
    try {
      const baseOrder =
        universeMedia.reduce((max, item) => Math.max(max, Number(item.sort_order) || 0), 0) + 1;
      const records = items.map((item, index) => ({
        universe: selectedUniverse,
        type: item.type,
        url: item.url,
        active: true,
        sort_order: baseOrder + index,
        position_x: 50,
        position_y: 50,
        fit: item.type === "video" ? "fill" : "cover",
        zoom: 100,
        ken_burns: item.type === "image",
      }));
      await base44.entities.HomeCarouselMedia.bulkCreate(records);
      await loadData(true);
      toast.success(`${items.length} média(s) ajouté(s).`);
    } catch (error) {
      toast.error("Impossible d'enregistrer les médias importés.", {
        description: describeRequestError(error, "POST HomeCarouselMedia (bulkCreate)"),
      });
    }
  };

  const handleMediaUpdate = async (id, patch) => {
    try {
      const updated = await base44.entities.HomeCarouselMedia.update(id, patch);
      setMedia((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updated, ...patch } : item))
      );
      toast.success("Média mis à jour.");
      return true;
    } catch (error) {
      toast.error("Impossible de mettre à jour ce média.", {
        description: describeRequestError(error, `PATCH HomeCarouselMedia/${id}`),
      });
      return false;
    }
  };

  const handleMediaDelete = async (id) => {
    if (!window.confirm("Supprimer ce média du carrousel ?")) return;
    try {
      await base44.entities.HomeCarouselMedia.delete(id);
      setMedia((prev) => prev.filter((item) => item.id !== id));
      toast.success("Média supprimé.");
    } catch (error) {
      toast.error("Impossible de supprimer ce média.", {
        description: describeRequestError(error, `DELETE HomeCarouselMedia/${id}`),
      });
    }
  };

  const handleMove = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= universeMedia.length) return;
    const reordered = [...universeMedia];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(target, 0, moved);

    const nextMedia = media.map((item) => {
      const nextIndex = reordered.findIndex((entry) => entry.id === item.id);
      return nextIndex >= 0 ? { ...item, sort_order: nextIndex } : item;
    });
    setMedia(nextMedia);

    try {
      await base44.entities.HomeCarouselMedia.bulkUpdate(
        reordered.map((item, nextIndex) => ({ id: item.id, sort_order: nextIndex }))
      );
    } catch (error) {
      toast.error("Impossible de réordonner les médias.", {
        description: describeRequestError(error, "PATCH HomeCarouselMedia (bulkUpdate)"),
      });
      await loadData(true);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="w-6 h-6 animate-spin text-white/30" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 p-5" style={{ background: "rgba(15,10,25,0.6)" }}>
        <div className="flex items-center gap-2 mb-1">
          <ImageIcon className="w-4 h-4" style={{ color: "#a855f7" }} />
          <h2 className="text-sm font-black text-white uppercase tracking-tight">Médias d'accueil / Carrousels</h2>
        </div>
        <p className="text-[10px] text-white/40 leading-relaxed">
          Gère les visuels de fond et le texte superposé de chaque module de la page d'accueil. Les changements sont visibles dès la prochaine ouverture de l'accueil.
        </p>
      </div>

      {loadErrors.length > 0 && (
        <div
          className="rounded-2xl border border-red-500/30 p-4"
          style={{ background: "rgba(127,29,29,0.18)" }}
        >
          <p className="text-xs font-black text-red-200">Chargement incomplet</p>
          <ul className="mt-2 space-y-1">
            {loadErrors.map((message, index) => (
              <li
                key={`${index}-${message}`}
                className="text-[10px] text-red-200/80 break-words"
              >
                {message}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => loadData()}
            className="mt-3 px-3 py-1.5 rounded-lg text-[10px] font-black text-white"
            style={{ background: "rgba(239,68,68,0.35)" }}
          >
            Réessayer
          </button>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {CAROUSEL_UNIVERSES.map((universe) => {
          const count = media.filter((item) => item.universe === universe.key).length;
          const active = universe.key === selectedUniverse;
          return (
            <button
              key={universe.key}
              type="button"
              onClick={() => setSelectedUniverse(universe.key)}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-[11px] font-bold transition border ${
                active
                  ? "text-white border-purple-400/50 bg-purple-500/15"
                  : "text-white/45 border-white/10 bg-white/[0.02] hover:text-white/70"
              }`}
            >
              {universe.label}
              <span className={`px-1.5 py-0.5 rounded-full text-[9px] ${active ? "bg-purple-500/30 text-white" : "bg-white/10 text-white/50"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <CarouselUniverseConfig
        config={config}
        defaultDuration={defaultCarouselDuration(selectedUniverse)}
        defaultHideText={selectedUniverse === "youtube" || selectedUniverse === "twitch"}
        onSave={handleConfigSave}
        saving={savingConfig}
      />

      <CarouselUploader key={selectedUniverse} onUploaded={handleUploaded} />

      <div className="space-y-3">
        {universeMedia.length ? (
          universeMedia.map((item, index) => (
            <CarouselMediaCard
              key={item.id}
              media={item}
              index={index}
              total={universeMedia.length}
              previewAspect={universeMeta.previewAspect}
              onUpdate={handleMediaUpdate}
              onDelete={handleMediaDelete}
              onMove={handleMove}
            />
          ))
        ) : (
          <div className="rounded-2xl border border-white/10 p-8 text-center" style={{ background: "rgba(15,10,25,0.45)" }}>
            <p className="text-xs font-bold text-white/50">Aucun média pour {universeMeta.label}.</p>
            <p className="text-[10px] text-white/30 mt-1">Le visuel par défaut actuel reste affiché sur l'accueil.</p>
          </div>
        )}
      </div>
    </div>
  );
}