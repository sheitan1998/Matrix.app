import React, { useEffect, useMemo, useState } from "react";
import { Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import SeoContentBlock from "@/components/seo/SeoContentBlock";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CREATOR_PLATFORMS } from "@/components/prospecteurs/CreatorPlatformCards";
import { serverTags } from "@/lib/serverTags";

const SECTION_STYLE = {
  background: "rgba(18,9,28,0.6)",
  border: "1px solid rgba(168,85,247,0.18)",
};
const FIELD_STYLE = {
  background: "rgba(10,5,15,0.55)",
  borderColor: "rgba(168,85,247,0.25)",
};
const OUTLINE_BUTTON = {
  background: "rgba(138,79,255,0.1)",
  color: "#a855f7",
  border: "1px solid rgba(138,79,255,0.2)",
};
const DANGER_BUTTON = {
  background: "rgba(239,68,68,0.1)",
  color: "#ef4444",
  border: "1px solid rgba(239,68,68,0.2)",
};

const EMPTY_LINK = { label: "", href: "" };
const EMPTY_FAQ = { question: "", answer: "" };

const cleanLinks = (links) =>
  (Array.isArray(links) ? links : [])
    .map((link) => ({
      label: String(link?.label || "").trim(),
      href: String(link?.href || "").trim(),
    }))
    .filter((link) => link.label && link.href);

const cleanFaq = (faq) =>
  (Array.isArray(faq) ? faq : [])
    .map((item) => ({
      question: String(item?.question || "").trim(),
      answer: String(item?.answer || "").trim(),
    }))
    .filter((item) => item.question && item.answer);

/** Contenu enregistré par le gérant, ou null pour utiliser les valeurs par défaut. */
function normalizeSaved(saved) {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return null;
  return {
    intro: typeof saved.intro === "string" ? saved.intro : "",
    links: cleanLinks(saved.links),
    faq: cleanFaq(saved.faq),
  };
}

/**
 * Section « Rejoindre et soutenir » d'une fiche créateur.
 * Le gérant peut modifier le texte, les liens et la FAQ ; le contenu est
 * enregistré dans CreatorChannel.join_support et rendu via SeoContentBlock.
 */
export default function CreatorFaqBlock({ creator, isOwner = false, onSaved }) {
  const name = creator.name;
  const platform = CREATOR_PLATFORMS[creator.platform] || CREATOR_PLATFORMS.youtube;
  const creatorTags = serverTags(creator);

  const defaultFaq = [
    {
      question: `Comment soutenir ${name} dans le classement ?`,
      answer: `Chaque visiteur peut voter pour ${name} une fois toutes les 2 heures. Les votes du mois déterminent sa place dans le classement Best Creator.`,
    },
    {
      question: `Où retrouver ${name} ?`,
      answer: `${name} publie sur ${platform.label}. Retrouvez sa chaîne via le bouton « Voir la chaîne » de cette fiche.`,
    },
  ];

  if (creatorTags.length > 0) {
    defaultFaq.push({
      question: `Quel est l'univers de ${name} ?`,
      answer: `${name} partage des contenus autour de ${creatorTags.slice(0, 3).join(", ")}.`,
    });
  }

  const defaultLinks = [
    ...creatorTags.slice(0, 3).map((tag) => ({
      href: `/best-creator?tag=${encodeURIComponent(tag)}`,
      label: `Autres créateurs #${tag}`,
    })),
    { href: "/best-creator", label: "Tous les créateurs Best Creator" },
    { href: "/guides-createurs", label: "Guides et tutoriels créateurs" },
  ];

  const saved = useMemo(() => normalizeSaved(creator.join_support), [creator.join_support]);
  const content = saved || { intro: "", links: defaultLinks, faq: defaultFaq };

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    setEditing(false);
    setDraft(null);
  }, [creator.id]);

  const startEditing = () => {
    setDraft({
      intro: content.intro || "",
      links: (content.links.length ? content.links : [EMPTY_LINK]).map((link) => ({ ...link })),
      faq: (content.faq.length ? content.faq : [EMPTY_FAQ]).map((item) => ({ ...item })),
    });
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setDraft(null);
  };

  const updateLink = (index, field, value) => {
    setDraft((prev) => ({
      ...prev,
      links: prev.links.map((link, position) =>
        position === index ? { ...link, [field]: value } : link,
      ),
    }));
  };

  const addLink = () => {
    setDraft((prev) => ({ ...prev, links: [...prev.links, { ...EMPTY_LINK }] }));
  };

  const removeLink = (index) => {
    setDraft((prev) => ({ ...prev, links: prev.links.filter((_, position) => position !== index) }));
  };

  const updateFaq = (index, field, value) => {
    setDraft((prev) => ({
      ...prev,
      faq: prev.faq.map((item, position) =>
        position === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addFaq = () => {
    setDraft((prev) => ({ ...prev, faq: [...prev.faq, { ...EMPTY_FAQ }] }));
  };

  const removeFaq = (index) => {
    setDraft((prev) => ({ ...prev, faq: prev.faq.filter((_, position) => position !== index) }));
  };

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    try {
      const payload = {
        intro: draft.intro.trim(),
        links: cleanLinks(draft.links),
        faq: cleanFaq(draft.faq),
      };
      await base44.entities.CreatorChannel.update(creator.id, { join_support: payload });
      onSaved?.(payload);
      toast.success("Section « Rejoindre et soutenir » mise à jour.");
      setEditing(false);
      setDraft(null);
    } catch {
      toast.error("Impossible d'enregistrer la section. Réessaie.");
    } finally {
      setSaving(false);
    }
  };

  if (editing && draft) {
    return (
      <section
        aria-label={`Modifier Rejoindre et soutenir ${name}`}
        className="mt-6 rounded-2xl p-5 sm:p-6"
        style={SECTION_STYLE}
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: "#a855f7" }}>
              Édition
            </p>
            <h2 className="text-base sm:text-lg font-black text-white">Rejoindre et soutenir {name}</h2>
          </div>
          <button
            type="button"
            onClick={cancelEditing}
            className="h-8 px-3 rounded-lg text-[10px] font-bold flex items-center gap-1 tap-sm shrink-0"
            style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <X className="w-3 h-3" /> Annuler
          </button>
        </div>

        <label className="block text-[11px] font-bold text-white/70 mb-1" htmlFor="creator-join-intro">
          Texte d'introduction
        </label>
        <Textarea
          id="creator-join-intro"
          value={draft.intro}
          onChange={(event) => setDraft((prev) => ({ ...prev, intro: event.target.value }))}
          rows={3}
          placeholder="Présente comment rejoindre et soutenir la chaîne."
          className="text-xs"
          style={FIELD_STYLE}
        />

        <div className="mt-5 flex items-center justify-between gap-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-white/90">Liens</h3>
          <button
            type="button"
            onClick={addLink}
            className="h-8 px-3 rounded-lg text-[10px] font-bold flex items-center gap-1 tap-sm"
            style={OUTLINE_BUTTON}
          >
            <Plus className="w-3 h-3" /> Ajouter un lien
          </button>
        </div>
        <div className="space-y-2 mt-2">
          {draft.links.map((link, index) => (
            <div key={index} className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto]">
              <Input
                value={link.label}
                onChange={(event) => updateLink(index, "label", event.target.value)}
                placeholder="Libellé"
                className="h-9 text-xs"
                style={FIELD_STYLE}
              />
              <Input
                value={link.href}
                onChange={(event) => updateLink(index, "href", event.target.value)}
                placeholder="/best-creator"
                className="h-9 text-xs"
                style={FIELD_STYLE}
              />
              <button
                type="button"
                onClick={() => removeLink(index)}
                aria-label="Supprimer le lien"
                className="h-9 w-9 rounded-lg flex items-center justify-center tap-sm"
                style={DANGER_BUTTON}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-white/90">Questions fréquentes</h3>
          <button
            type="button"
            onClick={addFaq}
            className="h-8 px-3 rounded-lg text-[10px] font-bold flex items-center gap-1 tap-sm"
            style={OUTLINE_BUTTON}
          >
            <Plus className="w-3 h-3" /> Ajouter une question
          </button>
        </div>
        <div className="space-y-3 mt-2">
          {draft.faq.map((item, index) => (
            <div
              key={index}
              className="rounded-xl p-3"
              style={{ background: "rgba(10,5,15,0.45)", border: "1px solid rgba(168,85,247,0.18)" }}
            >
              <div className="flex items-start gap-2">
                <Input
                  value={item.question}
                  onChange={(event) => updateFaq(index, "question", event.target.value)}
                  placeholder="Question"
                  className="h-9 text-xs"
                  style={FIELD_STYLE}
                />
                <button
                  type="button"
                  onClick={() => removeFaq(index)}
                  aria-label="Supprimer la question"
                  className="h-9 w-9 rounded-lg flex items-center justify-center tap-sm shrink-0"
                  style={DANGER_BUTTON}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <Textarea
                value={item.answer}
                onChange={(event) => updateFaq(index, "answer", event.target.value)}
                rows={2}
                placeholder="Réponse"
                className="mt-2 text-xs"
                style={FIELD_STYLE}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-5">
          <button
            type="button"
            onClick={cancelEditing}
            className="h-9 px-3 rounded-lg text-[10px] font-bold tap-sm"
            style={{ background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="h-9 px-4 rounded-lg text-[10px] font-black text-white flex items-center gap-1.5 tap-sm disabled:opacity-60"
            style={{ background: "linear-gradient(135deg, #8a4fff, #5b21b6)", boxShadow: "0 0 14px rgba(138,79,255,0.3)" }}
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Enregistrer
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="relative">
      {isOwner && (
        <div className="flex justify-end mt-6 -mb-3">
          <button
            type="button"
            onClick={startEditing}
            className="h-8 px-3 rounded-lg text-[10px] font-bold flex items-center gap-1 tap-sm"
            style={OUTLINE_BUTTON}
          >
            <Pencil className="w-3 h-3" /> Modifier la section
          </button>
        </div>
      )}
      <SeoContentBlock
        title={`Rejoindre et soutenir ${name}`}
        intro={content.intro || undefined}
        faq={content.faq}
        links={content.links}
      />
    </div>
  );
}