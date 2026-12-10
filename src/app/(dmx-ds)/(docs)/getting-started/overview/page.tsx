import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';

export const metadata: Metadata = { title: 'Tổng quan' };

const LAYERS = [
  { id: 'token', title: 'Token', body: 'Màu, bo góc, bóng, khoảng cách, chữ — khai một lần trong @theme của globals.css.', href: '/foundations/colors' },
  { id: 'primitive', title: 'Primitive', body: 'Button, IconButton, Badge, Icon… viết lại bằng TSX + Tailwind, chỉ dùng class sinh từ token.', href: '/components/button' },
  { id: 'page', title: 'Khối trang', body: 'Molecule / organism ở repo sản phẩm ghép từ primitive — không tự vẽ lại nút, nhãn, icon.', href: '/getting-started/usage' },
];

const PRINCIPLES = [
  ['Trust-First Hierarchy', 'Tín hiệu tin cậy (chính hãng, đổi trả, giao lắp) đặt TRƯỚC thông số, ở màn hình đầu.'],
  ['Full-Cost Transparency', 'Giá trọn gói hiển thị ngay, không chi phí ẩn.'],
  ['Decision Tool', 'Thông số kỹ thuật được dịch ra ý nghĩa thực tế.'],
  ['Progressive Commitment', 'Khám phá → so sánh → giỏ hàng.'],
  ['Mobile-Native Patterns', 'Bottom sheet thay modal, CTA dính đáy, vùng chạm ≥ 44pt.'],
];

export default function Page() {
  return (
    <DocsPage
      href="/getting-started/overview"
      title="Design System Điện máy XANH"
      lead="Token, nền tảng và component dùng chung cho các sản phẩm web ĐMX — bản chép từ DMX-AI-UI, dựng thành trang tài liệu."
    >
      <DocsHeading id="nguon">Nguồn</DocsHeading>
      <p>
        Gốc là kit SaaS <strong>ZEN Kaiz</strong> đổi màu nhấn sang xanh ĐMX <InlineCode>#2A83E9</InlineCode>, sau đó chỉnh theo bảng màu live
        dienmayxanh.com (2026-10-07) và các quyết định PO / QC. Bundle gốc nằm ở <InlineCode>_ds/</InlineCode> — chỉ để tham chiếu, không import.
      </p>
      <p className="mt-md">
        Đây <strong>chưa phải brand system ĐMX hoàn chỉnh</strong>: ramp xanh còn tạm, chưa có component commerce đầy đủ (product card, giá,
        countdown, trả góp).
      </p>

      <DocsHeading id="cau-truc">Cấu trúc 3 tầng</DocsHeading>
      <div data-id="overview-layers" className="mt-lg grid gap-md sm:grid-cols-3">
        {LAYERS.map((l, i) => (
          <Link
            key={l.id}
            href={l.href}
            data-id={`overview-layers-${l.id}`}
            className="group flex flex-col gap-sm rounded-lg border border-border-light p-lg transition-colors duration-150 ease-zen hover:border-selected"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-brand-subtle text-sm font-bold text-docs-nav-active">{i + 1}</span>
            <span className="font-semibold text-heading">{l.title}</span>
            <span className="text-sm text-text-secondary">{l.body}</span>
            <span className="mt-auto flex items-center gap-xs text-sm font-semibold text-link">
              Xem
              <IconChevronRightLineMedium className="size-4" />
            </span>
          </Link>
        ))}
      </div>

      <DocsHeading id="nguyen-tac">Nguyên tắc thiết kế</DocsHeading>
      <ol data-id="overview-principles" className="flex flex-col gap-md">
        {PRINCIPLES.map(([t, d], i) => (
          <li key={t} className="flex gap-md">
            <span className="w-6 shrink-0 font-bold text-docs-nav-active">{i + 1}.</span>
            <span>
              <strong className="text-heading">{t}</strong> — {d}
            </span>
          </li>
        ))}
      </ol>

      <DocsHeading id="quyet-dinh">Quyết định PO đã chốt</DocsHeading>
      <ul className="flex list-disc flex-col gap-sm pl-xl">
        <li>Font <strong>Inter</strong> (latin + latin-ext + vietnamese). Chỉ light mode — không làm dark mode.</li>
        <li>Màu giá đỏ <InlineCode>price #D92D20</InlineCode> (4,83:1). CTA + link xanh <InlineCode>action #2A83E9</InlineCode>.</li>
        <li>Bo góc: pill cho control 1 dòng · Badge 4px · card 8px mobile / 12px từ md · sheet 28 · dialog 24.</li>
        <li>Focus: một rule global viền liền 2px màu action — component không tự vẽ ring.</li>
      </ul>
    </DocsPage>
  );
}
