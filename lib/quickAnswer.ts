import type { DHBVNData } from './dhbvn-api';

/**
 * Generates a concise 40-55 word extractable summary for Google AI Overviews,
 * Perplexity, ChatGPT Search, and zero-JS crawlers.
 */
export function buildQuickAnswer(districtName: string, outages: DHBVNData[]): string {
  if (!outages || outages.length === 0) {
    return (
      `No active DHBVN feeder outage records are currently listed for ${districtName}. ` +
      `A missing record does not prove every locality has power, as local transformer, ` +
      `cable, or individual connection faults may not appear in feeder-level data — call 1912 for a connection-specific update.`
    );
  }

  const top = outages[0];
  const areaList = top.areas && top.areas.length > 0 ? top.areas.slice(0, 3).join(', ') : top.feeder;
  const eta = top.restoration_time && top.restoration_time.trim()
    ? `${top.restoration_time} (latest estimate)`
    : 'no restoration estimate available';

  return (
    `DHBVN currently lists ${outages.length} active feeder outage${outages.length > 1 ? 's' : ''} in ${districtName}. ` +
    `Reported areas include ${areaList} (${top.feeder}). ` +
    `Expected restoration: ${eta}. Call 1912 for connection-specific updates.`
  );
}
