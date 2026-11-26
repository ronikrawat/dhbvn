import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { districtFromSlug } from '@/lib/district-slug';
import { DISTRICTS } from '@/lib/district';
import { EmbedWidgetClient } from '@/components/EmbedWidgetClient';

export const dynamicParams = false;

interface RouteParams {
  params: Promise<{ district: string }>;
}

export function generateStaticParams() {
  return DISTRICTS.map(d => ({
    district: d.name.trim().toLowerCase().replace(/\s+/g, '-'),
  }));
}

export const metadata: Metadata = {
  title: 'DHBVN Live Outage Widget',
  robots: { index: false, follow: true },
};

export default async function EmbedDistrictRoute({ params }: RouteParams) {
  const { district: slug } = await params;
  const district = districtFromSlug(slug);
  if (!district) notFound();

  return <EmbedWidgetClient districtId={district.id} districtName={district.name} />;
}
