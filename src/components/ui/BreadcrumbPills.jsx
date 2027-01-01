import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home, Gamepad2, Folder } from "lucide-react";

const PILL =
  "inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300";
const PILL_LINK =
  "border-purple-500/30 bg-[#0D0518]/70 text-white/70 backdrop-blur-md hover:border-purple-400 hover:bg-purple-500/15 hover:text-white hover:shadow-[0_0_14px_rgba(191,90,242,0.45)]";
const PILL_CURRENT =
  "border-purple-400 bg-purple-600/25 text-white shadow-[0_0_14px_rgba(191,90,242,0.5)]";

function iconFor(item, index) {
  if (item.icon) return item.icon;
  if (index === 0 && (item.to === "/" || item.href === "/")) return Home;
  if (/^\/(tuto-gaming|dofus|fortnite|rocket|gta|farming)/.test(item.to || item.href || "")) return Gamepad2;
  return Folder;
}

/**
 * Fil d'Ariane sous forme de pilules de navigation.
 * items: [{ label, to | href, icon? }] — le dernier élément est la page courante.
 */
export default function BreadcrumbPills({ items = [], className = "" }) {
  const list = items.filter((item) => item && item.label);
  if (!list.length) return null;
  return (
    <nav aria-label="Fil d’Ariane" className={`mb-4 ${className}`}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-1.5 gap-y-2 p-0">
        {list.map((item, index) => {
          const last = index === list.length - 1;
          const target = item.to || item.href;
          const Icon = iconFor(item, index);
          const content = (
            <>
              <Icon className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
              <span className={last ? "truncate" : ""} style={last ? { maxWidth: "min(60vw, 28rem)" } : undefined}>{item.label}</span>
            </>
          );
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
              {index > 0 && <ChevronRight className="h-3 w-3 shrink-0 text-purple-300/60" aria-hidden="true" />}
              {target && !last ? (
                <Link to={target} className={`${PILL} ${PILL_LINK}`}>{content}</Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={`${PILL} ${last ? PILL_CURRENT : PILL_LINK}`}>{content}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
