'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/components/zen/lib/cn';

/** Mục lục phải "Trong trang này" — scroll-spy, vạch active trượt theo section. */
export function Toc({ items }: { items: Array<{ id: string; title: string }> }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: '-80px 0px -60% 0px' },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  const idx = Math.max(0, items.findIndex((i) => i.id === active));
  return (
    <nav aria-label="Trong trang này" className="text-body-small">
      <p className="mb-2 font-semibold">Trong trang này</p>
      <div className="relative pl-3">
        <span className="absolute top-0 bottom-0 left-0 w-px bg-border-neutral-pale" />
        <span
          className="absolute left-0 h-7 w-0.5 rounded-full bg-content-neutral-strongest transition-transform duration-(--motion-slow) ease-smooth"
          style={{ transform: `translateY(${idx * 28}px)` }}
        />
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className={cn(
                  'flex h-7 items-center truncate transition-colors duration-(--motion-fast)',
                  i.id === active ? 'font-medium text-content-neutral-strongest' : 'text-content-neutral-light hover:text-content-neutral-strongest',
                )}
              >
                {i.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
