import { SITE_URL } from '@/lib/dhbvn-config';
import { DISTRICTS } from '@/lib/district';
import { slugFor } from '@/lib/district-slug';
import { WAVE1_SECTORS } from '@/lib/sectors';

export async function GET() {
  const base = SITE_URL.replace(/\/+$/, '');
  const districtLines = DISTRICTS.map(
    (d) => `- [${d.name} Power Cut Status](${base}/${slugFor(d.name)})`
  ).join('\n');
  const historyLines = DISTRICTS.map(
    (d) => `- [${d.name} Outage History](${base}/${slugFor(d.name)}/history)`
  ).join('\n');
  const sectorLines = WAVE1_SECTORS.map(
    (s) => `- [${s.name}, ${s.districtName} Power Cut Status](${base}/${s.districtSlug}/${s.slug}): ${s.landmarks}`
  ).join('\n');

  const body = [
    '# DHBVN Power Outage Tracker',
    '> Real-time DHBVN (Dakshin Haryana Bijli Vitran Nigam) electricity outage & 11kV/33kV feeder status across 12 South Haryana districts, updated every 5 minutes.',
    '',
    '## Live Machine-Readable Feeds',
    `- [District JSON Feed](${base}/api/dhbvn?district={1..12})`,
    `- [District Markdown Feed](${base}/api/dhbvn/md?district={1..12})`,
    '',
    '## Key Guides & Tools',
    `- [DHBVN Complaint Number 1912 & CGRF Escalation Guide](${base}/dhbvn-complaint)`,
    `- [Statewide Outage History](${base}/history)`,
    '',
    '## District Trackers (12 DHBVN Districts)',
    districtLines,
    '',
    '## District Outage History Archives',
    historyLines,
    '',
    `## Sector & Locality Trackers (${WAVE1_SECTORS.length} Areas)`,
    sectorLines,
    '',
  ].join('\n');

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
