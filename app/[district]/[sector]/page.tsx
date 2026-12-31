import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin, Phone, Zap, History, ShieldAlert } from 'lucide-react';
import { SITE_URL } from '@/lib/dhbvn-config';
import { DHBVNData, fetchAllDHBVNRawRows, filterActiveOutages } from '@/lib/dhbvn-api';
import { routeForDistrictId } from '@/lib/district-slug';
import { WAVE1_SECTORS, getSector, getSectorsForDistrict } from '@/lib/sectors';
import { getRealFeedersForSector } from '@/lib/sector-feeders';
import { getRecentSectorHistory } from '@/lib/database/outage-history';
import { SectorLiveStatus } from '@/components/SectorLiveStatus';
import { SiteFooter } from '@/components/SiteFooter';

export const dynamicParams = false;
export const revalidate = 300;

interface RouteParams {
  params: Promise<{ district: string; sector: string }>;
}

export function generateStaticParams() {
  return WAVE1_SECTORS.map(s => ({
    district: s.districtSlug,
    sector: s.slug,
  }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { district, sector: sectorSlug } = await params;
  const sector = getSector(district, sectorSlug);
  if (!sector) return {};

  const canonical = `${SITE_URL}/${sector.districtSlug}/${sector.slug}`;
  const hinglishTitle = `${sector.name} ${sector.districtName} Power Cut Today — Light Kab Aayegi`;
  const title =
    hinglishTitle.length <= 60
      ? hinglishTitle
      : `${sector.name} ${sector.districtName} Power Cut Today — Live DHBVN`;
  const description = `Live DHBVN power cut in ${sector.name}, ${sector.districtName} (${sector.landmarks}) — updated every 5 min. Check 11kV feeder status, restoration time & 1912.`;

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
      description: `Live DHBVN electricity outage & feeder status for ${sector.name}, ${sector.districtName}.`,
    },
  };
}

interface InitialOutageSnapshot {
  data: DHBVNData[];
  fetchedAtLabel: string;
}

function formatIstSnapshot(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date) + ' IST';
}

async function getInitialOutages(districtId: number): Promise<InitialOutageSnapshot | undefined> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const raw = await fetchAllDHBVNRawRows(String(districtId), {
      signal: controller.signal,
      revalidateSeconds: revalidate,
    });
    return {
      data: filterActiveOutages(raw),
      fetchedAtLabel: formatIstSnapshot(new Date()),
    };
  } catch (err) {
    // During initial `next build`, allow build to succeed with client fallback
    // rather than failing the build or fabricating outage data.
    if (process.env.NEXT_PHASE === 'phase-production-build') {
      return undefined;
    }
    // During runtime ISR regeneration, throw so Next.js retains the last
    // successfully cached HTML instead of overwriting it with a loading state.
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

export default async function SectorRoute({ params }: RouteParams) {
  const { district, sector: sectorSlug } = await params;
  const sector = getSector(district, sectorSlug);
  if (!sector) notFound();

  const [initialSnapshot, recentHistory] = await Promise.all([
    getInitialOutages(sector.districtId),
    getRecentSectorHistory(sector.districtId, sector.matchTokens, 8),
  ]);

  const feeders = getRealFeedersForSector(sector);
  const divisions = [...new Set(feeders.map(f => f.division))];
  const subdivisions = [...new Set(feeders.map(f => f.sub_division))];

  const districtRoute = routeForDistrictId(sector.districtId);
  const historyRoute = `/${sector.districtSlug}/history`;
  const canonical = `${SITE_URL}/${sector.districtSlug}/${sector.slug}`;
  const siblingSectors = getSectorsForDistrict(sector.districtSlug).filter(s => s.slug !== sector.slug);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: sector.districtName, item: `${SITE_URL}${districtRoute}` },
      { '@type': 'ListItem', position: 3, name: sector.name, item: canonical },
    ],
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-400 mb-6">
          <Link href="/" className="hover:text-primary-400 transition-colors">DHBVN Home</Link>
          <span>/</span>
          <Link href={districtRoute} className="hover:text-primary-400 transition-colors">{sector.districtName}</Link>
          <span>/</span>
          <span className="text-neutral-200">{sector.name}</span>
        </nav>

        {/* Hero */}
        <header className="mb-8">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-primary-500/10 border border-primary-500/25 text-primary-300 text-[11px] font-mono mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>{sector.districtName.toUpperCase()} · DHBVN LOCAL FEEDER TRACKER</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-foreground">
            {`${sector.name}, ${sector.districtName} Power Cut Status Today`}
          </h1>
          <p className="text-sm text-neutral-400 mt-2 max-w-3xl leading-relaxed">
            Covers <strong className="text-neutral-200">{sector.landmarks}</strong>. {sector.gridNote}
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Link
              href={districtRoute}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-primary-400 hover:text-primary-300"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All {sector.districtName} Feeders
            </Link>
            <Link
              href={historyRoute}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-neutral-200"
            >
              <History className="w-3.5 h-3.5" /> {sector.districtName} Outage History
            </Link>
            <Link
              href="/dhbvn-complaint"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300"
            >
              <ShieldAlert className="w-3.5 h-3.5" /> 1912 &amp; CGRF Complaint Guide
            </Link>
          </div>
        </header>

        {/* Live Telemetry */}
        <SectorLiveStatus
          districtId={sector.districtId}
          districtName={sector.districtName}
          sectorName={sector.name}
          sectorSlug={sector.slug}
          districtSlug={sector.districtSlug}
          matchTokens={sector.matchTokens}
          initialData={initialSnapshot?.data}
          initialFetchedAt={initialSnapshot?.fetchedAtLabel}
          catalogFeederCount={feeders.length}
        />

        {/* Real DHBVN Feeders & Substations */}
        <section className="mb-10">
          <h2 className="text-xl font-display font-semibold text-foreground mb-2">
            {sector.name} {sector.districtName} Bijli Kaat — DHBVN Feeders &amp; Substations
          </h2>
          <p className="text-xs text-neutral-400 mb-4">
            Official DHBVN feeder catalog entries mapped to {sector.name}
            {divisions.length > 0 ? ` (${divisions.join(', ')} division)` : ''}.
          </p>

          {feeders.length > 0 ? (
            <div className="rounded-sm board-panel overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-neutral-800 text-left text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                    <th className="px-4 py-2.5">Feeder Name</th>
                    <th className="px-4 py-2.5">Substation (Grid)</th>
                    <th className="px-4 py-2.5">Sub-Division</th>
                    <th className="px-4 py-2.5">Division</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/50">
                  {feeders.map((f, idx) => (
                    <tr key={`${f.cin_14}-${idx}`} className="hover:bg-neutral-900/60">
                      <td className="px-4 py-2.5 font-mono text-neutral-200">{f.feeder_name}</td>
                      <td className="px-4 py-2.5 font-mono text-neutral-400">{f.ss_name}</td>
                      <td className="px-4 py-2.5 text-neutral-400">{f.sub_division}</td>
                      <td className="px-4 py-2.5 text-neutral-400">{f.division}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-4 rounded-sm board-panel text-xs text-neutral-400">
              No dedicated feeder mapping is currently available in our public catalog for {sector.name}. {sector.name} is served under DHBVN {sector.districtName} urban feeders — use the{' '}
              <Link href={districtRoute} className="text-primary-400 underline">
                full {sector.districtName} live board
              </Link>{' '}
              to search your colony or society feeder name.
            </div>
          )}

          {subdivisions.length > 0 && (
            <p className="text-xs text-neutral-500 mt-3 font-mono">
              Serving Sub-Divisions: {subdivisions.join(' · ')}
            </p>
          )}
        </section>

        {/* Recent Historical Outages for this Sector */}
        {recentHistory.length > 0 && (
          <section className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-xl font-display font-semibold text-foreground">
                Recent Power Cut History in {sector.name}
              </h2>
              <Link href={historyRoute} className="text-xs font-mono text-primary-400 hover:text-primary-300">
                Full {sector.districtName} History →
              </Link>
            </div>
            <div className="rounded-sm board-panel overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-neutral-800 text-left text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                    <th className="px-4 py-2.5">Feeder</th>
                    <th className="px-4 py-2.5">Start Time</th>
                    <th className="px-4 py-2.5">Restoration</th>
                    <th className="px-4 py-2.5">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/50">
                  {recentHistory.map((row) => (
                    <tr key={row.id} className="hover:bg-neutral-900/60">
                      <td className="px-4 py-2.5 font-mono text-neutral-200">{row.feeder}</td>
                      <td className="px-4 py-2.5 font-mono text-neutral-400 whitespace-nowrap">{row.startTime}</td>
                      <td className="px-4 py-2.5 font-mono text-neutral-400 whitespace-nowrap">{row.restorationTime || 'Not specified'}</td>
                      <td className="px-4 py-2.5 text-neutral-400">{row.reason || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Concise Complaint & District Navigation */}
        <section className="rounded-sm board-panel p-4 sm:p-5 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-neutral-300 leading-relaxed">
            For local faults not shown in feeder telemetry, call DHBVN <strong className="font-mono text-primary-300">1912</strong> / <strong className="font-mono text-neutral-200">1800-180-4334</strong> or review{' '}
            <Link href={historyRoute} className="text-primary-400 underline">{sector.districtName} outage history</Link>.
          </p>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href="tel:1912"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary-500/20 border border-primary-500/40 text-primary-300 text-xs font-mono"
            >
              <Phone className="w-3.5 h-3.5" /> Dial 1912
            </a>
            <Link
              href="/dhbvn-complaint"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-mono"
            >
              Complaint &amp; Status Guide →
            </Link>
            <Link
              href={districtRoute}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-mono"
            >
              {sector.districtName} Live Board →
            </Link>
          </div>
        </section>

        {/* Sibling Sectors Hub-and-Spoke */}
        {siblingSectors.length > 0 && (
          <section className="pt-6 border-t border-neutral-800">
            <h2 className="text-sm font-mono uppercase tracking-wider text-neutral-400 mb-3">
              Other {sector.districtName} Sectors &amp; Colonies
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {siblingSectors.map(s => (
                <Link
                  key={s.slug}
                  href={`/${s.districtSlug}/${s.slug}`}
                  className="px-3 py-2 rounded-sm border border-neutral-800 bg-neutral-900/50 hover:border-primary-500/50 text-xs text-neutral-300 hover:text-foreground flex items-center justify-between transition-colors"
                >
                  <span>{s.name}</span>
                  <Zap className="w-3 h-3 text-primary-400/60" />
                </Link>
              ))}
            </div>
          </section>
        )}
        <SiteFooter />
      </div>
    </main>
  );
}
