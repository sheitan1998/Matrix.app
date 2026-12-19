import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

export default function useHomeCarousel() {
  const [mediaByUniverse, setMediaByUniverse] = useState({});
  const [configByUniverse, setConfigByUniverse] = useState({});

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const [mediaRes, configRes] = await Promise.all([
          base44.entities.HomeCarouselMedia.filter(
            { active: true },
            { sort: "sort_order", limit: 300 }
          ),
          base44.entities.HomeCarouselConfig.list({ limit: 100 }),
        ]);
        if (!active) return;

        const mediaItems = mediaRes?.items || mediaRes || [];
        const configItems = configRes?.items || configRes || [];

        const groupedMedia = {};
        for (const item of mediaItems) {
          if (!item?.universe || !item?.url) continue;
          if (!groupedMedia[item.universe]) groupedMedia[item.universe] = [];
          groupedMedia[item.universe].push(item);
        }
        Object.values(groupedMedia).forEach((list) =>
          list.sort((left, right) => (Number(left.sort_order) || 0) - (Number(right.sort_order) || 0))
        );

        const groupedConfig = {};
        for (const item of configItems) {
          if (item?.universe) groupedConfig[item.universe] = item;
        }

        setMediaByUniverse(groupedMedia);
        setConfigByUniverse(groupedConfig);
      } catch {
        /* Les visuels par défaut restent affichés si la configuration est indisponible. */
      }
    };

    load();
    const onVisible = () => {
      if (document.visibilityState === "visible") load();
    };
    window.addEventListener("focus", load);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      window.removeEventListener("focus", load);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return { mediaByUniverse, configByUniverse };
}