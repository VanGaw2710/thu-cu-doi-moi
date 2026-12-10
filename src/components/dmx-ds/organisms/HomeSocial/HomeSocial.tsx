'use client';

import { useState } from 'react';
import { HOME_SOCIAL } from '@/data/dmx-ds/coreflow/home';

interface HomeSocialProps {
  /** Tab mở sẵn: `Tất cả` · `YouTube` · `TikTok` · `Facebook` */
  defaultTab?: string;
  onOpen?: (id: string) => void;
}

const TABS = ['Tất cả', 'YouTube', 'TikTok', 'Facebook'];

/**
 * Khối "Mạng xã hội DienmayXANH" trang chủ: thẻ trắng bo 24 · tiêu đề + tab dạng phân đoạn (Tất cả · YouTube · TikTok · Facebook) · dải 4 bài cuộn ngang
 * (desktop 4 / màn, mobile 1,3). Bài: khung 16:9 gạch chéo giữ chỗ + nhãn loại nội dung + nhãn nền tảng · tiêu đề 2 dòng · lượt xem · ngày.
 * Bài đăng DỰNG 2026-10-14 (chưa có nguồn thật). Viết lại từ `home-social` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeSocial({ defaultTab = 'Tất cả', onOpen }: HomeSocialProps) {
  const [tab, setTab] = useState(defaultTab);
  const posts = HOME_SOCIAL.filter((x) => tab === 'Tất cả' || x.platform === tab).slice(0, 4);
  return (
    <section data-id="home-social" aria-labelledby="home-social-title" className="rounded-dialog bg-bg-surface p-lg text-text-primary">
      <div className="mb-md flex flex-wrap items-center justify-between gap-sm">
        <h2 id="home-social-title" className="text-lg leading-6 font-semibold uppercase">
          Mạng xã hội DienmayXANH
        </h2>
        <div role="tablist" aria-label="Nền tảng" data-id="home-social-tabs" className="flex gap-xl" /* Đối chiếu 2026-11-17: prototype ZEN Tab size small style subtle → tab gạch chân cao 40, cách 24 (trước: segmented nền xám) */>
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={t === tab}
              onClick={() => setTab(t)}
              className={`relative h-10 cursor-pointer py-sm text-sm ${t === tab ? 'font-semibold text-text-primary' : 'font-medium text-text-secondary hover:text-text-primary'}`}
            >
              {t}
              {t === tab && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-action" />}
            </button>
          ))}
        </div>
      </div>
      <div data-id="home-social-list" className="no-scrollbar grid snap-x snap-mandatory auto-cols-[calc((100%_-_12px)/1.3)] grid-flow-col gap-md overflow-x-auto lg:auto-cols-[calc((100%_-_36px)/4)]">
        {posts.map((a) => (
          <div
            key={a.id}
            data-id={`home-social-${a.id}`}
            role="link"
            tabIndex={0}
            onClick={() => onOpen?.(a.id)}
            onKeyDown={(e) => e.key === 'Enter' && onOpen?.(a.id)}
            className="flex snap-start cursor-pointer flex-col gap-2.5 rounded-2xl bg-bg-surface p-sm ring-1 ring-border-light ring-inset hover:bg-cf-hover"
          >
            <div className="relative flex aspect-video items-end overflow-hidden rounded-lg bg-[repeating-linear-gradient(135deg,var(--color-cf-hover)_0_8px,var(--color-bg-subtle)_8px_16px)] p-sm">
              <span className="rounded-md bg-bg-surface px-1.5 py-0.5 font-mono text-xs text-cf-ink-2">{a.slot}</span>
              <span className="absolute top-sm right-sm rounded-full bg-bg-surface px-sm py-0.75 text-xs font-semibold text-link">{a.platform}</span>
            </div>
            <div className="flex flex-col gap-1.5 px-xs pb-xs">
              <div className="line-clamp-2 text-cf-article leading-5 font-semibold">{a.title}</div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-text-secondary">
                <span>{a.views}</span>
                <span aria-hidden>·</span>
                <span>{a.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
