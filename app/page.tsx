import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, ShieldAlert, Zap, History, ArrowRight } from 'lucide-react';
import { SITE_URL } from '@/lib/dhbvn-config';
import { DISTRICTS } from '@/lib/district';
import { routeForDistrictId } from '@/lib/district-slug';
import { WAVE1_SECTORS } from '@/lib/sectors';
import { SeoFooter } from '@/components/SeoFooter';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'DHBVN Power Cut Today — Live Haryana Schedule & Light Status',
  description:
    'Check live electricity cuts, DHBVN power cut schedule & when light will come back in Gurgaon (Gurugram), Faridabad, Ballabgarh & Haryana today.',
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    title: 'DHBVN Power Cut Today — Live Haryana Schedule & Light Status',
    description:
      'Live DHBVN electricity cut & power cut schedule across all 12 South Haryana districts including Gurgaon, Faridabad, Ballabgarh & Hisar.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DHBVN Power Cut Today — Live Haryana Schedule & Light Status',
    description: 'Check live Haryana power cuts, DHBVN schedule & restoration times.',
  },
};

export default function Home() {
  const priorityOrder = new Map<number, number>([
    [8, 0],  // Gurugram
    [10, 1], // Faridabad
  ]);
  const orderedDistricts = [...DISTRICTS].sort((a, b) => {
    const pa = priorityOrder.get(a.id) ?? 99;
    const pb = priorityOrder.get(b.id) ?? 99;
    return pa - pb;
  });

  const featuredSectorSlugs = new Set([
    'gurugram/sector-57',
    'gurugram/sector-56',
    'gurugram/dlf-phase-3',
    'gurugram/dlf-phase-1',
    'gurugram/sector-14',
    'gurugram/sector-43',
    'faridabad/ballabgarh',
    'faridabad/nit-3',
    'faridabad/old-faridabad',
    'faridabad/sector-21',
    'faridabad/sector-15',
    'faridabad/sector-75',
    'hisar/model-town',
    'hisar/sector-14',
    'hisar/urban-estate',
    'rewari/dharuhera',
  ]);
  const featuredSectors = WAVE1_SECTORS.filter((s) =>
    featuredSectorSlugs.has(`${s.districtSlug}/${s.slug}`)
  );

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'DHBVN Outage Tracker — PowerCutStatus.in',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon.png`,
    areaServed: DISTRICTS.map((d) => ({ '@type': 'City', name: d.name })),
  };

  return (
    <main className="min-h-screen bg-background text-foreground max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <header className="mb-8 pb-6 border-b border-neutral-800/80">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="eyebrow text-primary-400">SOUTH HARYANA · LIVE DHBVN TELEMETRY</span>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="tel:1912"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-primary-500/15 hover:bg-primary-500/25 border border-primary-500/40 text-primary-300 text-xs font-mono font-semibold"
            >
              <Phone className="w-3.5 h-3.5" /> 1912 Helpline
            </a>
            <Link
              href="/dhbvn-complaint"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 text-amber-300 text-xs font-mono"
            >
              <ShieldAlert className="w-3.5 h-3.5" /> Complaint &amp; CGRF
            </Link>
            <Link
              href="/history"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 text-xs font-mono"
            >
              <History className="w-3.5 h-3.5" /> Outage History
            </Link>
          </div>
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-foreground">
          DHBVN Haryana Power Cut Today — Live Light &amp; Schedule Status
        </h1>
        <p className="mt-3 text-sm text-neutral-300 max-w-3xl leading-relaxed">
          Check live electricity cuts and today&apos;s DHBVN power cut schedule across all 12 South Haryana districts — including Gurgaon (Gurugram), Faridabad, Ballabgarh, and Hisar. Search your sector, colony, or feeder to see why there is a power cut and when electricity will come back in your area today.
        </p>

        {/* 3-step quick guide */}
        <ol className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-neutral-400">
          <li className="rounded-sm border border-neutral-800/80 bg-neutral-900/40 px-3 py-2">
            <strong className="text-neutral-200 font-mono">1. Select district:</strong> Open Gurgaon (Gurugram), Faridabad, Ballabgarh, or your Haryana district board.
          </li>
          <li className="rounded-sm border border-neutral-800/80 bg-neutral-900/40 px-3 py-2">
            <strong className="text-neutral-200 font-mono">2. Search your area:</strong> Enter your sector, colony, or village to see live faults or scheduled cuts.
          </li>
          <li className="rounded-sm border border-neutral-800/80 bg-neutral-900/40 px-3 py-2">
            <strong className="text-neutral-200 font-mono">3. Check restoration:</strong> See <em>aaj light kitne baje tak aayegi</em> in your location, or dial 1912.
          </li>
        </ol>
      </header>

      {/* 12 DHBVN District Cards */}
      <section className="mb-12" aria-label="DHBVN Districts">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-primary-400" />
          <h2 className="text-sm font-mono uppercase tracking-wider text-neutral-400">
            Check Electricity Cut &amp; Power Cut Schedule by Haryana District
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {orderedDistricts.map((d) => {
            const href = routeForDistrictId(d.id);
            return (
              <Link
                key={d.id}
                href={href}
                className="group p-4 rounded-sm board-panel hover:border-primary-500/50 transition-all flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-base font-display font-semibold text-foreground group-hover:text-primary-300 transition-colors">
                    {d.name} Power Cut Status
                  </p>
                  <p className="text-xs text-neutral-400 mt-0.5 font-mono">
                    Live feeders, sectors &amp; 1912 info
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-primary-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick Sector Shortcuts */}
      <section className="mb-12" aria-label="Popular Sectors">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-4 h-4 text-primary-400" />
          <h2 className="text-sm font-mono uppercase tracking-wider text-neutral-400">
            Popular Sectors &amp; Colonies — Live Light Cut Status
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {featuredSectors.map((s) => (
            <Link
              key={`${s.districtSlug}-${s.slug}`}
              href={`/${s.districtSlug}/${s.slug}`}
              className="px-3 py-2 rounded-sm border border-neutral-800/80 bg-neutral-900/40 hover:border-primary-500/50 text-xs text-neutral-300 hover:text-foreground flex items-center justify-between gap-2 transition-colors"
            >
              <span className="truncate">{s.name}, {s.districtName}</span>
              <span className="text-[10px] font-mono text-primary-400">Live</span>
            </Link>
          ))}
        </div>
      </section>

      <SeoFooter />
      <SiteFooter />
    </main>
  );
}
