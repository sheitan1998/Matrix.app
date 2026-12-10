import React, { useRef, useState } from 'react';
import { GripVertical } from 'lucide-react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function DofusHudWindow({
  title,
  icon: Icon,
  initialStyle,
  width = 'auto',
  zIndex = 60,
  onFocus,
  children,
  footer,
}) {
  const [pos, setPos] = useState(null);
  const [dragging, setDragging] = useState(false);
  const ref = useRef(null);
  const dragRef = useRef(null);

  function handlePointerDown(event) {
    if (event.button !== 0) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = {
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      width: rect.width,
      height: rect.height,
    };
    setPos({ x: rect.left, y: rect.top });
    setDragging(true);
    onFocus?.();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  }

  function handlePointerMove(event) {
    const drag = dragRef.current;
    if (!drag) return;
    setPos({
      x: clamp(event.clientX - drag.offsetX, 0, window.innerWidth - drag.width),
      y: clamp(event.clientY - drag.offsetY, 0, window.innerHeight - drag.height),
    });
  }

  function handlePointerUp(event) {
    dragRef.current = null;
    setDragging(false);
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  }

  const style = pos ? { left: pos.x, top: pos.y } : initialStyle;

  return (
    <section
      ref={ref}
      data-theme-modal
      role="region"
      aria-label={title}
      className={`fixed overflow-hidden rounded-lg border border-amber-700/60 bg-[#0c0906]/95 text-amber-100 shadow-[0_12px_32px_rgba(0,0,0,0.65)] backdrop-blur ${dragging ? 'select-none' : ''}`}
      style={{ ...style, width, zIndex }}
    >
      <header
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex cursor-move touch-none items-center gap-1.5 border-b border-amber-800/50 bg-gradient-to-b from-amber-900/40 to-[#140e08] px-2 py-1"
      >
        <GripVertical className="h-3 w-3 shrink-0 text-amber-500/70" aria-hidden="true" />
        {Icon && <Icon className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />}
        <span className="truncate text-[10px] font-black uppercase tracking-wider text-amber-200">{title}</span>
      </header>
      <div className="p-2">{children}</div>
      {footer}
    </section>
  );
}