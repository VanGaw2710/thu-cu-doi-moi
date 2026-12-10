import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomeTemplate } from '@/components/dmx-ds/organisms/HomeTemplate/HomeTemplate';
import { ListingTemplate } from '@/components/dmx-ds/organisms/ListingTemplate/ListingTemplate';
import { PDPTemplate } from '@/components/dmx-ds/organisms/PDPTemplate/PDPTemplate';
import { CartTemplate } from '@/components/dmx-ds/organisms/CartTemplate/CartTemplate';
import { CheckoutTemplate } from '@/components/dmx-ds/organisms/CheckoutTemplate/CheckoutTemplate';
import { OrderTemplate } from '@/components/dmx-ds/organisms/OrderTemplate/OrderTemplate';
import { findTemplate } from '@/data/dmx-ds/docs/templates';

export const metadata: Metadata = { title: 'Preview', robots: { index: false } };

const TEMPLATE = { home: HomeTemplate, listing: ListingTemplate, pdp: PDPTemplate, cart: CartTemplate, checkout: CheckoutTemplate, order: OrderTemplate };

/** Trang trần 1 trang mẫu — `?active=used,flash-sale` mở vùng (bỏ trống = đóng băng hết · `all` = mở hết). Link trong vùng mở chạy như thường */
export default async function PreviewTemplatePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ active?: string }> }) {
  const [{ slug }, { active }] = await Promise.all([params, searchParams]);
  const t = findTemplate(slug);
  if (!t) notFound();
  const Template = TEMPLATE[t.slug];
  return <Template active={active === 'all' ? 'all' : (active ?? '').split(',').filter(Boolean)} />;
}
