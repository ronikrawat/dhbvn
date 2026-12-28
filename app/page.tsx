import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Phone, ShieldAlert, Zap, History, ArrowRight } from 'lucide-react';
import { SITE_URL } from '@/lib/dhbvn-config';
import { DISTRICTS } from '@/lib/district';
import { fetchAllDHBVNRawRows, filterActiveOutages } from '@/lib/dhbvn-api';
import { routeForDistrictId } from '@/lib/district-slug';
import { WAVE1_SECTORS, getSectorsForDistrict } from '@/lib/sectors';
import { SeoFooter } from '@/components/SeoFooter';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'DHBVN Power Cut Today — Live Haryana Light Status & Schedule',
  description:
    'Live DHBVN power cut status & schedule across Gurgaon, Faridabad, Ballabgarh, Hisar & 12 Haryana districts. Updated every 5 min — check light kab aayegi.',
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    title: 'DHBVN Power Cut Today — Live Haryana Light Status & Schedule',
    description:
      'Live DHBVN electricity cut & power cut schedule across all 12 South Haryana districts including Gurgaon, Faridabad, Ballabgarh & Hisar. Updated every 5 min.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DHBVN Power Cut Today — Live Haryana Light Status & Schedule',
    description: 'Check live Haryana power cuts, DHBVN schedule & restoration times. Updated every 5 min.',
  },
};

async function getDistrictActiveCounts(): Promise<Map<number, number> | null> {
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return null;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const results = await Promise.allSettled(
      DISTRICTS.map(async (d) => {
        const raw = await fetchAllDHBVNRawRows(String(d.id), {
          signal: controller.signal,
          revalidateSeconds: revalidate,
        });
        return [d.id, filterActiveOutages(raw).length] as const;
      })
    );
    const counts = new Map<number, number>();
    for (const r of results) {
      if (r.status === 'fulfilled') {
        counts.set(r.value[0], r.value[1]);
      }
    }
    return counts.size > 0 ? counts : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default async function Home() {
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

  const activeCounts = await getDistrictActiveCounts();
  const totalActiveOutages = activeCounts
    ? Array.from(activeCounts.values()).reduce((sum, n) => sum + n, 0)
    : null;

  return (
    <main className="min-h-screen bg-background text-foreground max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16">

      <header className="mb-8 pb-6 border-b border-neutral-800/80">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="eyebrow text-primary-400">SOUTH HARYANA · LIVE DHBVN TELEMETRY</span>
            {totalActiveOutages !== null && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300">
                <span className={`w-1.5 h-1.5 rounded-full ${totalActiveOutages > 0 ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                {totalActiveOutages > 0
                  ? `${totalActiveOutages} active feeder ${totalActiveOutages === 1 ? 'outage' : 'outages'} across Haryana`
                  : 'All tracked feeders clear right now'}
              </span>
            )}
          </div>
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
            const count = activeCounts?.get(d.id);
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
                    {count === undefined
                      ? 'Live feeders, sectors & 1912 info'
                      : count > 0
                        ? `${count} active ${count === 1 ? 'feeder outage' : 'feeder outages'} · Live`
                        : 'No active feeder outages · Live'}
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

      {/* All Tracked Sectors by District (1-click crawlability for all 116 sector pages) */}
      <section className="mb-12" aria-label="All Tracked Sectors by District">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-sm font-mono uppercase tracking-wider text-neutral-400">
            All Tracked Sectors &amp; Towns ({WAVE1_SECTORS.length})
          </h2>
          <Link href="/history" className="text-xs font-mono text-primary-400 hover:text-primary-300">
            View District History →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {orderedDistricts.map((d) => {
            const districtRoute = routeForDistrictId(d.id);
            const slug = districtRoute.replace(/^\//, '');
            const sectors = getSectorsForDistrict(slug);
            if (sectors.length === 0) return null;
            return (
              <div
                key={`dir-${d.id}`}
                className="rounded-sm border border-neutral-800/80 bg-neutral-900/30 p-3.5"
              >
                <div className="flex items-center justify-between mb-2">
                  <Link
                    href={districtRoute}
                    className="text-xs font-mono font-semibold text-primary-300 hover:text-primary-200"
                  >
                    {d.name} ({sectors.length})
                  </Link>
                  <Link
                    href={`${districtRoute}/history`}
                    className="text-[11px] font-mono text-neutral-500 hover:text-neutral-300"
                  >
                    History
                  </Link>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sectors.map((s) => (
                    <Link
                      key={`${s.districtSlug}-${s.slug}`}
                      href={`/${s.districtSlug}/${s.slug}`}
                      className="px-2 py-0.5 rounded-sm border border-neutral-800 bg-neutral-950/60 hover:border-primary-500/40 text-[11px] text-neutral-400 hover:text-neutral-200 transition-colors"
                    >
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SeoFooter />
      <SiteFooter />
    </main>
  );
}
