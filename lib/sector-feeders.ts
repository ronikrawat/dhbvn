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

function normalizeCatalogText(value: string): string {
  return value.toUpperCase().replace(/[-_./]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasBoundaryTokenMatch(normalizedHay: string, rawToken: string): boolean {
  const normalizedToken = normalizeCatalogText(rawToken);
  if (!normalizedToken) return false;
  // Prevent "SECTOR 9" matching "SECTOR 91" or "NIT" matching "UNITED",
  // while allowing alphanumeric sector suffixes like "21P" or "16B".
  const trailing = /[0-9]$/.test(normalizedToken) ? '(?![0-9])' : '(?![A-Z0-9])';
  const pattern = new RegExp(`(?<![A-Z0-9])${escapeRegExp(normalizedToken)}${trailing}`);
  return pattern.test(normalizedHay);
}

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

  const matched = allRows.filter(row => {
    const hay = normalizeCatalogText(`${row.feeder_name} ${row.ss_name} ${row.sub_division} ${row.division}`);
    return sector.matchTokens.some(tok => hasBoundaryTokenMatch(hay, tok));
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
