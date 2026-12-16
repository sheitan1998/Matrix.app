import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Skull, Swords, ScrollText, Castle, CalendarDays, Map, Shirt, FlaskConical, Dices } from 'lucide-react';
import { DOFUS_NAV_ITEMS, isNavItemActive } from './dofusNavItems';

const ICONS = { Layers, Skull, Swords, ScrollText, Castle, CalendarDays, Map, Shirt, FlaskConical, Dices };

export default function DofusTopNav({ tab, category, onSelect }) {
  return (
    <nav
      aria-label="Navigation Dofus"
      className="sticky top-0 z-30 -mx-4 mb-6 border-b border-border bg-popover/90 backdrop-blur-md"
    >
      <ul className="mx-auto flex max-w-7xl items-stretch gap-1 overflow-x-auto px-2 sm:px-4 lg:justify-center">
        {DOFUS_NAV_ITEMS.map((item) => {
          const Icon = ICONS[item.icon];
          const active = isNavItemActive(item, tab, category);
          const className = `group relative flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-1 px-1 text-[10px] font-semibold uppercase tracking-wide transition-colors sm:h-[4.5rem] sm:w-20 sm:text-[11px] ${
            active ? 'text-primary' : item.highlight ? 'text-primary/80 hover:text-primary' : 'text-muted-foreground hover:text-foreground'
          }`;
          const content = (
            <>
              <Icon className="h-6 w-6 transition-transform group-hover:scale-110 sm:h-7 sm:w-7" aria-hidden="true" />
              <span className="max-w-full truncate">{item.label}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary transition-opacity ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`}
              />
            </>
          );
          return (
            <li key={item.id} className="shrink-0">
              {item.to ? (
                <Link to={item.to} className={className}>{content}</Link>
              ) : (
                <button type="button" aria-current={active ? 'page' : undefined} onClick={() => onSelect(item)} className={className}>{content}</button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
