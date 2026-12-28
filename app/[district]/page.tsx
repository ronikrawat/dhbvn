import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DistrictPage from '@/components/DistrictPage';
import { SITE_URL } from '@/lib/dhbvn-config';
import {
  ALL_DISTRICT_SLUGS,
  districtFromSlug,
  slugFor,
} from '@/lib/district-slug';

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
  if (!district) {
    return {};
  }
  const canonical = `${SITE_URL}/${slugFor(district.name)}`;
  const isGurugram = district.id === 8;
  const isFaridabad = district.id === 10;

  const title = isGurugram
    ? 'Gurugram (Gurgaon) Power Cut Today Live — DHBVN Status'
    : isFaridabad
      ? 'Faridabad Power Cut Today Live — Light Kab Aayegi (DHBVN)'
      : `${district.name} Power Cut Today Live — DHBVN Light Status`;

  const description = isGurugram
    ? 'Live power cut in Gurgaon (Gurugram) today — updated every 5 min. Check affected sectors, DLF feeders, restoration time (ERT) & 1912 helpline.'
    : isFaridabad
      ? 'Faridabad & Ballabgarh power cut today live — updated every 5 min. See active DHBVN feeder outages, restoration time (ERT) & light kab aayegi.'
      : `Live electricity cut in ${district.name} today — updated every 5 min. Check DHBVN power cut schedule, affected areas & restoration time (ERT).`;

  return {
    title: title.slice(0, 60),
    description: description.slice(0, 155),
    alternates: { canonical },
    openGraph: {
      type: 'website',
      url: canonical,
      title: title.slice(0, 60),
      description: description.slice(0, 155),
    },
    twitter: {
      card: 'summary_large_image',
      title: title.slice(0, 60),
      description: `Real-time power outage updates for ${district.name}, Haryana.`,
    },
  };
}

export default async function DistrictRoute({ params }: RouteParams) {
  const { district: slug } = await params;
  const district = districtFromSlug(slug);
  if (!district) {
    notFound();
  }
  return <DistrictPage district={district} />;
}
