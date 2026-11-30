import type { DHBVNData } from './dhbvn-api';

/**
 * Generates a concise 40-55 word extractable summary for Google AI Overviews,
 * Perplexity, ChatGPT Search, and zero-JS crawlers.
 */
export function buildQuickAnswer(districtName: string, outages: DHBVNData[]): string {
  if (!outages || outages.length === 0) {
    return (
      `No DHBVN 11kV or 33kV feeder outages are currently reported in ${districtName}. ` +
      `Grid supply across ${districtName} is normal. If your individual premises has no electricity, ` +
      `it may be a local transformer fuse or service cable fault — call DHBVN 1912 (toll-free).`
    );
  }

  const top = outages[0];
  const areaList = top.areas && top.areas.length > 0 ? top.areas.slice(0, 3).join(', ') : top.feeder;
  const eta = top.restoration_time && top.restoration_time.trim()
    ? top.restoration_time
    : 'pending physical line inspection';

  return (
    `DHBVN currently reports ${outages.length} active feeder outage${outages.length > 1 ? 's' : ''} in ${districtName}. ` +
    `Affected areas include ${areaList} (${top.feeder}). ` +
    `Expected restoration: ${eta}. Dial 1912 for individual fault complaints.`
  );
}
