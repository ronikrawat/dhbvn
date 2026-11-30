import fs from 'fs';
import path from 'path';
import type { SectorDef } from './sectors';

export interface FeederCatalogRow {
  division: string;
  sub_division: string;
  ss_name: string;
  feeder_name: string;
  cin_14: string;
}

const CIRCLE_FILES: Record<SectorDef['districtSlug'], string[]> = {
  gurugram: ['gurugram-1.json', 'gurugram-2.json'],
  faridabad: ['faridabad.json'],
  hisar: ['hisar.json'],
  rewari: ['rewari.json'],
  bhiwani: ['bhiwani.json'],
  sirsa: ['sirsa.json'],
  jind: ['jind.json'],
  palwal: ['palwal.json'],
  fatehabad: ['fatehabad.json'],
  mahendargarh: ['narnaul.json'],
};

/**
 * Reads the static DHBVN feeder catalog on the server and returns real matching
 * feeders, substations, divisions, and subdivisions for a given sector.
 */
export function getRealFeedersForSector(sector: SectorDef): FeederCatalogRow[] {
  const files = CIRCLE_FILES[sector.districtSlug] || [];
  const allRows: FeederCatalogRow[] = [];

  for (const file of files) {
    const filePath = path.join(process.cwd(), 'public', 'data', 'feeders', file);
    if (!fs.existsSync(filePath)) continue;
    try {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as FeederCatalogRow[];
      allRows.push(...parsed);
    } catch {
      // Ignore malformed catalog files gracefully
    }
  }

  const tokens = sector.matchTokens.map(t => t.toUpperCase());
  const matched = allRows.filter(row => {
    const hay = `${row.feeder_name} ${row.ss_name} ${row.sub_division} ${row.division}`.toUpperCase();
    return tokens.some(tok => hay.includes(tok));
  });

  // Deduplicate by cin_14 (or feeder+ss)
  const seen = new Set<string>();
  const unique: FeederCatalogRow[] = [];
  for (const r of matched) {
    const key = r.cin_14 || `${r.ss_name}::${r.feeder_name}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(r);
    }
  }

  return unique.slice(0, 16);
}
