'use client';

import type { ReactNode } from 'react';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { ZenLogo } from '@/components/zen/atoms/ZenLogo/ZenLogo';
import { CodeBlock } from '@/components/zen/docs/CodeBlock';
import {
  IconCode02Line,
  IconImageLine,
  IconLinkExternalLine,
  IconPackageLine,
  IconTerminalBrowserLine,
  IconType01Line,
  IconUserCircleLine,
} from '@/components/zen/atoms/Icon/icons';

/* Toàn bộ nội dung trang là thông tin nguồn thật của repo (không phải data giả lập) */

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group/ext inline-flex h-8 items-center gap-1 rounded-full border border-border-neutral-subtle bg-bg-surface px-3 text-button-s font-semibold text-content-neutral-strongest shadow-action transition-[background-color,scale] duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale active:scale-95"
    >
      {children}
      <Icon glyph={IconLinkExternalLine} size={14} className="transition-transform duration-(--motion-slow) ease-smooth group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" />
    </a>
  );
}

const ASSETS: { icon: IconGlyph; title: string; path: string; source: string; license: string; tone: 'green' | 'blue' | 'orange' }[] = [
  {
    icon: IconImageLine,
    title: 'Ảnh minh hoạ',
    path: 'public/zen/images/1–11',
    source: 'Trích từ file ZEN Kaiz Free (fill style Images/*). Ảnh 3D trừu tượng, không có người hay thương hiệu.',
    license: 'Theo ZEN Kaiz Free',
    tone: 'blue',
  },
  {
    icon: IconUserCircleLine,
    title: 'Ảnh avatar',
    path: 'public/zen/avatars/1–21',
    source: 'DỰNG: gradient trừu tượng tạo bằng script, thay cho 21 ảnh chân dung người thật không rõ nguồn trong file .fig.',
    license: 'Tự do',
    tone: 'green',
  },
  {
    icon: IconCode02Line,
    title: 'Logo ZEN Kaiz',
    path: 'public/zen/logo/*.svg',
    source: 'Vector gốc từ frame logo-Zen và Zen trong file .fig, bản đen và trắng. Component ZenLogo.',
    license: 'Theo ZEN Kaiz Free',
    tone: 'orange',
  },
];

export function Sources() {
  return (
    <div className="flex w-full flex-col gap-4">
      <article className="group/logo flex animate-slide-up flex-col gap-4 rounded-3xl border border-border-neutral-pale bg-bg-surface p-5 shadow-bottom-1 sm:flex-row sm:items-start" data-id="credits-zen">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-bg-neutral-subtle">
          <ZenLogo size={28} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-heading-4 font-semibold">ZEN Kaiz Design System</h3>
            <Badge tone="accent">Free v1.0.2</Badge>
            <Badge tone="neutral">Dizai Studio · Kaiz © 2026</Badge>
          </div>
          <p className="text-body-base text-content-neutral-base">Token màu, size, radius, chữ, shadow · 30 component · 1.585 icon đều lấy từ file Free này.</p>
          <ul className="flex flex-col gap-1 text-body-small text-content-neutral-base">
            <li><strong className="text-content-neutral-strongest">Được phép:</strong> FAQ của Dizai Studio ghi bản Free dùng cho mục đích cá nhân và thương mại.</li>
            <li><strong className="text-content-neutral-strongest">Chưa rõ:</strong> không có trang license riêng, không nêu điều khoản phân phối lại hay ghi công. Không công bố repo; vẫn ghi credit khi dùng.</li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-1">
            <ExternalLink href="https://zen.dizai.studio/#faq">Điều kiện sử dụng</ExternalLink>
            <ExternalLink href="https://zen.dizai.studio/">Trang chủ ZEN Kaiz</ExternalLink>
          </div>
        </div>
      </article>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {ASSETS.map((a, i) => (
          <article
            key={a.title}
            className="flex animate-slide-up flex-col gap-3 rounded-2xl border border-border-neutral-pale p-4 transition-[translate,box-shadow] duration-(--motion-slow) ease-smooth hover:-translate-y-1 hover:shadow-bottom-2"
            style={{ animationDelay: `${(i + 1) * 60}ms` }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex size-10 items-center justify-center rounded-full bg-bg-neutral-subtle"><Icon glyph={a.icon} size={20} /></span>
              <Badge tone={a.tone}>{a.license}</Badge>
            </div>
            <p className="text-body-extra font-semibold">{a.title}</p>
            <code className="font-mono text-body-small tracking-normal text-content-neutral-light">{a.path}</code>
            <p className="text-body-small text-content-neutral-base">{a.source}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function LicenseTable({ rows }: { rows: { name: string; meta: string; license: string; href: string }[] }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border-neutral-pale">
      {rows.map((r) => (
        <div key={r.name} className="flex items-center gap-3 border-b border-border-neutral-pale px-4 py-3 transition-colors duration-(--motion-fast) last:border-b-0 hover:bg-bg-neutral-pale">
          <div className="min-w-0 flex-1">
            <p className="text-body-base font-medium">{r.name}</p>
            <p className="text-body-small text-content-neutral-light">{r.meta}</p>
          </div>
          <Badge tone="green">{r.license}</Badge>
          <a href={r.href} target="_blank" rel="noopener noreferrer" aria-label={`Mở license ${r.name}`} className="inline-flex size-8 items-center justify-center rounded-full text-content-neutral-light transition-[background-color,color,scale] duration-(--motion-fast) hover:bg-bg-neutral-subtle hover:text-content-neutral-strongest active:scale-90">
            <Icon glyph={IconLinkExternalLine} size={16} />
          </a>
        </div>
      ))}
    </div>
  );
}

export function Fonts() {
  return (
    <div className="flex w-full flex-col gap-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-border-neutral-pale p-4">
          <div className="mb-2 flex items-center gap-2 text-content-neutral-light"><Icon glyph={IconType01Line} size={16} /><span className="text-body-small">Sans · toàn bộ UI</span></div>
          <p className="text-heading-2 font-semibold">Inter</p>
        </div>
        <div className="rounded-2xl border border-border-neutral-pale p-4">
          <div className="mb-2 flex items-center gap-2 text-content-neutral-light"><Icon glyph={IconTerminalBrowserLine} size={16} /><span className="text-body-small">Mono · code, token</span></div>
          <p className="font-mono text-heading-2 font-semibold tracking-normal">JetBrains Mono</p>
        </div>
      </div>
      <LicenseTable
        rows={[
          { name: 'Inter', meta: 'Google Fonts qua next/font · subset vietnamese', license: 'SIL OFL 1.1', href: 'https://fonts.google.com/specimen/Inter/license' },
          { name: 'JetBrains Mono', meta: 'Google Fonts qua next/font · subset vietnamese', license: 'SIL OFL 1.1', href: 'https://fonts.google.com/specimen/JetBrains+Mono/license' },
        ]}
      />
    </div>
  );
}

export function Libraries() {
  return (
    <LicenseTable
      rows={[
        { name: 'Next.js 15.5', meta: 'Framework, App Router', license: 'MIT', href: 'https://github.com/vercel/next.js/blob/canary/license.md' },
        { name: 'React · React DOM 19.1', meta: 'UI runtime', license: 'MIT', href: 'https://github.com/facebook/react/blob/main/LICENSE' },
        { name: 'Tailwind CSS 4.1', meta: 'Styling, @theme sinh từ token ZEN', license: 'MIT', href: 'https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE' },
        { name: 'marked 16.3', meta: 'Chỉ chạy lúc sinh docs, không ship runtime', license: 'MIT', href: 'https://github.com/markedjs/marked/blob/master/LICENSE.md' },
        { name: 'TypeScript 5.9', meta: 'Kiểm tra kiểu', license: 'Apache-2.0', href: 'https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt' },
      ]}
    />
  );
}

const TOOLS: { icon: IconGlyph; title: string; body: string }[] = [
  { icon: IconPackageLine, title: 'UI Annotate v2.7', body: 'Công cụ QC tự viết (public/ui-annotate, extension). Cùng source với Chrome extension v2.7.' },
  { icon: IconCode02Line, title: 'Claude Code', body: 'Dựng code design system và docs.' },
  { icon: IconUserCircleLine, title: 'Dữ liệu demo', body: 'Toàn bộ là DỰNG. Thương hiệu giả lập dùng chung: ZEN Store. Không dùng tên, dữ liệu, màn hình của công ty thật.' },
];

export function Tools() {
  return (
    <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
      {TOOLS.map((t) => (
        <article key={t.title} className="flex flex-col gap-2 rounded-2xl border border-border-neutral-pale p-4 transition-[translate,box-shadow] duration-(--motion-slow) ease-smooth hover:-translate-y-1 hover:shadow-bottom-2">
          <span className="flex size-10 items-center justify-center rounded-full bg-bg-neutral-subtle"><Icon glyph={t.icon} size={20} /></span>
          <p className="text-body-extra font-semibold">{t.title}</p>
          <p className="text-body-small text-content-neutral-base">{t.body}</p>
        </article>
      ))}
    </div>
  );
}

const SLIDE_CREDIT = `UI xây trên ZEN Kaiz Design System (Free) · Dizai Studio — zen.dizai.studio
Font: Inter, JetBrains Mono (SIL OFL 1.1) · Code: Next.js, React, Tailwind CSS (MIT)
Prototype vibecoded với Claude Code · Dữ liệu demo là giả lập`;

