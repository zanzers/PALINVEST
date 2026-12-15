"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const DRAG_THRESHOLD = 5; // pixels the mouse must move before it counts as a drag, not a click

export function HorizontalScroller({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0, pointerId: -1 });
  const [dragging, setDragging] = useState(false);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    // mouse only: touch and trackpad already scroll natively
    if (e.pointerType !== "mouse" || e.button !== 0 || !ref.current) return;

    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScroll: ref.current.scrollLeft,
      pointerId: e.pointerId,
    };
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    const el = ref.current;
    if (!state.active || !el) return;

    const delta = e.clientX - state.startX;

    if (!state.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      state.moved = true;
      el.setPointerCapture(state.pointerId); // keep following the mouse outside the row
      setDragging(true);
    }

    el.scrollLeft = state.startScroll - delta;
  }

  function endDrag() {
    if (!drag.current.active) return;
    drag.current.active = false;
    setDragging(false);
  }

  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      // stop the click that follows a drag from opening whatever card the mouse was released over
      onClickCapture={(e) => {
        if (drag.current.moved) {
          e.preventDefault();
          e.stopPropagation();
          drag.current.moved = false;
        }
      }}
      // stop the browser's own image/link dragging from fighting with ours
      onDragStart={(e) => e.preventDefault()}
      className={cn(
        "-mx-1 -my-2 flex gap-4 overflow-x-auto px-1 py-2 outline-none",
        "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "focus-visible:ring-2 focus-visible:ring-ring/50",
        dragging ? "cursor-grabbing select-none snap-none" : "snap-x snap-proximity md:cursor-grab",
      )}
    >
      {children}
    </div>
  );
}