import React from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

const BTN_CLASS = "h-8 min-w-8 px-2 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition tap-sm disabled:opacity-30 disabled:cursor-not-allowed";
const BTN_STYLE = { background: "rgba(138,79,255,0.08)", color: "#a855f7", border: "1px solid rgba(138,79,255,0.2)" };
const ACTIVE_STYLE = { background: "rgba(168,85,247,0.32)", color: "#fff", border: "1px solid rgba(168,85,247,0.65)" };

function pageItems(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
  const pages = new Set([1, total, current]);
  if (current > 1) pages.add(current - 1);
  if (current < total) pages.add(current + 1);
  if (current <= 3) [2, 3, 4].forEach((value) => pages.add(value));
  if (current >= total - 2) [total - 3, total - 2, total - 1].forEach((value) => pages.add(value));
  const sorted = [...pages].filter((value) => value >= 1 && value <= total).sort((a, b) => a - b);
  const items = [];
  sorted.forEach((value, index) => {
    if (index > 0 && value - sorted[index - 1] > 1) items.push(`gap-${value}`);
    items.push(value);
  });
  return items;
}

export default function NumberedPagination({
  page = 1,
  pageSize = 20,
  total = 0,
  onPageChange,
  scrollToId,
  className = "",
}) {
  const size = Math.max(1, Number(pageSize) || 20);
  const totalPages = Math.max(1, Math.ceil((Number(total) || 0) / size));
  const current = Math.min(Math.max(Number(page) || 1, 1), totalPages);

  if (totalPages <= 1) return null;

  const go = (next) => {
    const target = Math.min(Math.max(Number(next) || 1, 1), totalPages);
    if (target === current || !onPageChange) return;
    onPageChange(target);
    if (scrollToId) {
      requestAnimationFrame(() => {
        document.getElementById(scrollToId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <nav className={`flex flex-wrap items-center justify-center gap-1 ${className}`} aria-label="Pagination">
      <button
        type="button"
        onClick={() => go(1)}
        disabled={current === 1}
        className={BTN_CLASS}
        style={BTN_STYLE}
        aria-label="Première page"
      >
        <ChevronsLeft className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Première</span>
      </button>
      <button
        type="button"
        onClick={() => go(current - 1)}
        disabled={current === 1}
        className={BTN_CLASS}
        style={BTN_STYLE}
        aria-label="Page précédente"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Précédent</span>
      </button>

      {pageItems(current, totalPages).map((item) =>
        typeof item === "string" ? (
          <span key={item} className="px-1 text-[11px] text-white/30" aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => go(item)}
            className={BTN_CLASS}
            style={item === current ? ACTIVE_STYLE : BTN_STYLE}
            aria-label={`Page ${item}`}
            aria-current={item === current ? "page" : undefined}
          >
            {item}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => go(current + 1)}
        disabled={current === totalPages}
        className={BTN_CLASS}
        style={BTN_STYLE}
        aria-label="Page suivante"
      >
        <span className="hidden sm:inline">Suivant</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => go(totalPages)}
        disabled={current === totalPages}
        className={BTN_CLASS}
        style={BTN_STYLE}
        aria-label="Dernière page"
      >
        <span className="hidden sm:inline">Dernière</span>
        <ChevronsRight className="w-3.5 h-3.5" />
      </button>
    </nav>
  );
}