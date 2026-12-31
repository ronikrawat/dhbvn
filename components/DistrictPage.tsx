import OutageDashboardLoader from '@/components/OutageDashboardLoader';
import { SITE_URL } from '@/lib/dhbvn-config';
import { District, slugFor } from '@/lib/district-slug';
import { DHBVNData, fetchAllDHBVNRawRows, filterActiveOutages } from '@/lib/dhbvn-api';
import { buildQuickAnswer } from '@/lib/quickAnswer';
import { buildHindiDistrictSummary } from '@/lib/hindi-summary';

interface DistrictPageProps {
  district: District;
}

interface InitialDistrictSnapshot {
  active: DHBVNData[];
  raw: DHBVNData[];
}

async function getInitialOutages(districtId: number): Promise<InitialDistrictSnapshot | undefined> {
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return undefined;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const raw = await fetchAllDHBVNRawRows(String(districtId), {
      signal: controller.signal,
      revalidateSeconds: 300,
    });
    return {
      active: filterActiveOutages(raw),
      raw,
    };
  } catch {
    return undefined;
  } finally {
    clearTimeout(timer);
  }
}

function collectUniqueAreas(rows: DHBVNData[], excludeLower = new Set<string>(), limit = 40): string[] {
  const seen = new Set<string>(excludeLower);
  const out: string[] = [];
  for (const row of rows) {
    for (const rawArea of row.areas) {
      const area = rawArea.trim();
      if (!area) continue;
      const key = area.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(area);
      if (out.length >= limit) return out;
    }
  }
  return out;
}

export default async function DistrictPage({ district }: DistrictPageProps) {
  const canonical = `${SITE_URL}/${slugFor(district.name)}`;
  const snapshot = await getInitialOutages(district.id);
  const initialData = snapshot?.active;
  const quickAnswer = buildQuickAnswer(district.name, initialData ?? []);
  const hindiSummary = buildHindiDistrictSummary(district.name, initialData ?? []);
  const activeAreas = snapshot ? collectUniqueAreas(snapshot.active) : [];
  const activeAreaKeys = new Set(activeAreas.map((a) => a.toLowerCase()));
  const recentAreas = snapshot ? collectUniqueAreas(snapshot.raw, activeAreaKeys) : [];

  const datasetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `${district.name} Power Outage Live Feed`,
    description: `Active feeder outages in ${district.name}, Haryana — affected areas, start times, and expected restoration. Sourced from DHBVN, refreshed every 5 minutes.`,
    keywords: `${district.name} power outage, ${district.name} electricity outage, power cut ${district.name}, DHBVN ${district.name}`,
    temporal: 'Real-time, updated every 5 minutes',
    spatialCoverage: `${district.name}, Haryana, India`,
    url: canonical,
    creator: {
      '@type': 'Organization',
      name: 'DHBVN Outage Tracker',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'DHBVN Outage Tracker',
      url: SITE_URL,
    },
    license: 'https://creativecommons.org/publicdomain/zero/1.0/',
    isAccessibleForFree: true,
    distribution: [
      {
        '@type': 'DataDownload',
        encodingFormat: 'application/json',
        contentUrl: `${SITE_URL}/api/dhbvn?district=${district.id}`,
      },
    ],
  };

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: district.name, item: canonical },
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <p className="text-xs text-neutral-400 bg-neutral-900/50 border border-neutral-800/80 rounded-sm px-3.5 py-2.5 leading-relaxed">
          <strong className="text-primary-300 font-mono">Quick Status ({district.name}):</strong>{' '}
          {quickAnswer}
        </p>
      </div>

      <OutageDashboardLoader initialDistrictId={String(district.id)} initialData={initialData} />

      <section
        lang="hi"
        aria-label={`${hindiSummary.districtHi} बिजली कटौती जानकारी`}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6"
      >
        <div className="rounded-sm border border-neutral-800/80 bg-neutral-900/40 p-4 sm:p-5 space-y-1.5">
          <h2 className="text-sm font-semibold text-neutral-200">{hindiSummary.headline}</h2>
          <p className="text-xs text-neutral-300 leading-relaxed">{hindiSummary.statusLine}</p>
          <p className="text-[11px] text-neutral-400">{hindiSummary.helplineLine}</p>
        </div>
      </section>

      {(activeAreas.length > 0 || recentAreas.length > 0) && (
        <section
          aria-label={`Areas affected in ${district.name}`}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8"
        >
          <div className="rounded-sm border border-neutral-800/80 bg-neutral-900/40 p-4 sm:p-5 space-y-3">
            <h2 className="text-sm font-mono uppercase tracking-wider text-neutral-300">
              Areas Affected in {district.name} (Active &amp; Recent DHBVN Feed)
            </h2>
            {activeAreas.length > 0 && (
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-primary-400 mb-1.5">
                  Currently Active Areas ({activeAreas.length})
                </p>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {activeAreas.join(' · ')}
                </p>
              </div>
            )}
            {recentAreas.length > 0 && (
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-1.5">
                  Recently Cleared in DHBVN Feed ({recentAreas.length})
                </p>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {recentAreas.join(' · ')}
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
