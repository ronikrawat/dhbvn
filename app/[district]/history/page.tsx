import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ALL_DISTRICT_SLUGS,
  districtFromSlug,
  slugFor,
} from '@/lib/district-slug';
import HistoryTable from '@/components/HistoryTable';
import { SITE_URL } from '@/lib/dhbvn-config';
import { getInitialDistrictHistory } from '@/lib/database/outage-history';

export const dynamicParams = false;
export const revalidate = 300;

interface RouteParams {
  params: Promise<{ district: string }>;
}

export function generateStaticParams() {
  return ALL_DISTRICT_SLUGS.map((district) => ({ district }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { district: slug } = await params;
  const district = districtFromSlug(slug);
  if (!district) return {};
  const canonical = `${SITE_URL}/${slugFor(district.name)}/history`;
  const title = `${district.name} Outage History — DHBVN Power Cuts`;
  const description = `Historical power outage records for ${district.name} district — affected feeders, reasons, and restoration times collected from DHBVN.`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      url: canonical,
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: `Historical power outage records for ${district.name}, Haryana.`,
    },
  };
}

export default async function HistoryRoute({ params }: RouteParams) {
  const { district: slug } = await params;
  const district = districtFromSlug(slug);

  if (!district) notFound();

  const initialData = await getInitialDistrictHistory(district.id);
  const canonical = `${SITE_URL}/${slugFor(district.name)}/history`;
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: district.name, item: `${SITE_URL}/${slugFor(district.name)}` },
      { '@type': 'ListItem', position: 3, name: 'Outage History', item: canonical },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <HistoryTable districtId={district.id} districtName={district.name} initialData={initialData} />
    </>
  );
}
