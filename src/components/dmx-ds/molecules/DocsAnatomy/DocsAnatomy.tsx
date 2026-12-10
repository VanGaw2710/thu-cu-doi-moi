'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

export interface AnatomyMarker {
  n: number;
  /** `data-id` (hoặc selector CSS) của phần tử được chỉ trong `children` */
  target: string;
  /** Số nằm bên trái hay phải component */
  side?: 'left' | 'right';
  /** Chỉ vào giữa phần tử (khối lớn như ảnh) — mặc định chỉ vào dòng đầu (tối đa 14px từ mép trên) */
  center?: boolean;
}

interface DocsAnatomyProps {
  /** Component thật được chú thích — đo vị trí phần tử theo `markers` */
  children: ReactNode;
  markers: AnatomyMarker[];
  dataId: string;
}

type Placed = AnatomyMarker & { y: number; x: number };

const find = (root: HTMLElement, t: string) => root.querySelector<HTMLElement>(/^[a-z0-9-]+$/.test(t) ? `[data-id="${t}"]` : t);

/**
 * Hình "Giải phẫu" kiểu eBay Playbook (QC 2026-11-03, chỉ ProductCard): dựng component THẬT, đo từng phần tử theo `data-id`
 * rồi vẽ số thứ tự ở mép trái / phải + đường dẫn tới phần tử. Đo lại khi đổi cỡ (ResizeObserver) — không vẽ tay toạ độ.
 */
export function DocsAnatomy({ children, markers, dataId }: DocsAnatomyProps) {
  const box = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState<Placed[]>([]);

  useLayoutEffect(() => {
    const root = box.current;
    if (!root) return;
    const measure = () => {
      const base = root.getBoundingClientRect();
      setPlaced(
        markers.flatMap((m) => {
          const el = find(root, m.target);
          if (!el) return [];
          const r = el.getBoundingClientRect();
          // Giá trị theo phần tử thật: tâm dọc + mép gần phía số
          return [{ ...m, y: r.top - base.top + (m.center ? r.height / 2 : Math.min(r.height / 2, 14)), x: m.side === 'right' ? r.right - base.left : r.left - base.left }];
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    // Ảnh / badge tải xong làm đổi cao card
    root.querySelectorAll('img').forEach((i) => i.addEventListener('load', measure));
    return () => ro.disconnect();
  }, [markers]);

  return (
    // `isolate`: số / vạch dẫn z-10 · z-11 chỉ đè card, KHÔNG nổi lên thanh tab dính DocsPageTabs (z-10) — QC 2026-11-03
    <div data-id={dataId} className="relative isolate mx-auto w-fit px-10">
      <div ref={box} className="relative">
        {children}
        {placed.map((m) => (
          <span
            key={m.n}
            aria-hidden
            className="pointer-events-none absolute z-10 h-px bg-heading"
            style={m.side === 'right' ? { top: m.y, left: m.x, right: -28 } : { top: m.y, left: -28, width: m.x + 28 }}
          />
        ))}
        {placed.map((m) => (
          <span
            key={`n${m.n}`}
            data-id={`${dataId}-marker-${m.n}`}
            className="absolute z-11 flex size-6 -translate-y-1/2 items-center justify-center rounded-full bg-heading text-xs font-semibold text-text-inverse"
            style={m.side === 'right' ? { top: m.y, right: -40 } : { top: m.y, left: -40 }}
          >
            {m.n}
          </span>
        ))}
      </div>
    </div>
  );
}
