import React from 'react';
import { Link } from 'react-router-dom';
import { DOFUS_NAV_ITEMS, isNavItemActive } from './dofusNavItems';

export default function DofusTopNav({ tab, category, onSelect }) {
  return (
    <nav
      aria-label="Navigation Dofus"
      className="sticky top-0 z-30 -mx-4 mb-6 border-b border-border bg-popover/90 backdrop-blur-md"
    >
      <ul className="mx-auto flex max-w-7xl items-stretch gap-1 overflow-x-auto px-2 sm:px-4 md:justify-center md:overflow-visible">
        {DOFUS_NAV_ITEMS.map((item) => {
          const active = isNavItemActive(item, tab, category);
          const className = `group relative flex h-16 w-14 shrink-0 items-center justify-center transition-colors sm:h-[4.5rem] sm:w-[4.5rem] ${active ? 'bg-primary/10' : 'hover:bg-foreground/5'}`;
          const content = (
            <>
              <img
                src={item.icon}
                alt=""
                width={40}
                height={40}
                draggable={false}
                className={`h-8 w-8 object-contain transition duration-200 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:drop-shadow-[0_2px_6px_rgba(255,200,60,0.55)] group-focus-visible:scale-110 sm:h-10 sm:w-10 ${active ? 'scale-105 drop-shadow-[0_2px_6px_rgba(255,200,60,0.55)]' : 'opacity-90 group-hover:opacity-100'}`}
              />
              <span
                role="tooltip"
                className="pointer-events-none absolute left-1/2 top-full z-40 mt-1 hidden w-max max-w-[14rem] -translate-x-1/2 rounded-md border border-border bg-popover px-2.5 py-1.5 text-center shadow-lg group-hover:block group-focus-visible:block"
              >
                <span className="block text-xs font-bold text-foreground">{item.label}</span>
                <span className="block text-[11px] text-muted-foreground">{item.description}</span>
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary transition-opacity ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`}
              />
            </>
          );
          return (
            <li key={item.id} className="shrink-0">
              {item.to ? (
                <Link to={item.to} aria-label={`${item.label} : ${item.description}`} className={className}>{content}</Link>
              ) : (
                <button type="button" aria-label={`${item.label} : ${item.description}`} aria-current={active ? 'page' : undefined} onClick={() => onSelect(item)} className={className}>{content}</button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
