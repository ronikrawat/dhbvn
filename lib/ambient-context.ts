export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';
export type Season = 'winter' | 'spring' | 'summer' | 'monsoon' | 'autumn';

export interface AmbientContextState {
  timeOfDay: TimeOfDay;
  season: Season;
  hourIST: number;
  monthIST: number;
}

const istFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: 'numeric',
  month: 'numeric',
  hour12: false,
});

/**
 * Classifies IST hour into TimeOfDay:
 * - morning:   05:00 – 10:59
 * - afternoon: 11:00 – 15:59
 * - evening:   16:00 – 18:59
 * - night:     19:00 – 04:59
 */
export function getTimeOfDayFromHour(hour: number): TimeOfDay {
  const normalized = hour === 24 ? 0 : hour;
  if (normalized >= 5 && normalized <= 10) return 'morning';
  if (normalized >= 11 && normalized <= 15) return 'afternoon';
  if (normalized >= 16 && normalized <= 18) return 'evening';
  return 'night';
}

/**
 * Classifies Indian calendar month (1–12) into Haryana climate Season:
 * - winter:  Dec (12), Jan (1)
 * - spring:  Feb (2), Mar (3)
 * - summer:  Apr (4), May (5), Jun (6)
 * - monsoon: Jul (7), Aug (8), Sep (9)
 * - autumn:  Oct (10), Nov (11)
 */
export function getSeasonFromMonth(month: number): Season {
  if (month === 12 || month === 1) return 'winter';
  if (month === 2 || month === 3) return 'spring';
  if (month >= 4 && month <= 6) return 'summer';
  if (month >= 7 && month <= 9) return 'monsoon';
  return 'autumn';
}

export function detectIndianAmbientContext(date: Date = new Date()): AmbientContextState {
  const parts = istFormatter.formatToParts(date);
  const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const monthRaw = Number(parts.find((p) => p.type === 'month')?.value ?? '1');
  const hourIST = hourRaw === 24 ? 0 : hourRaw;
  const monthIST = monthRaw;

  return {
    timeOfDay: getTimeOfDayFromHour(hourIST),
    season: getSeasonFromMonth(monthIST),
    hourIST,
    monthIST,
  };
}

export const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: 'Morning',
  afternoon: 'Afternoon',
  evening: 'Evening',
  night: 'Night',
};

export const SEASON_LABELS: Record<Season, string> = {
  winter: 'Winter',
  spring: 'Spring',
  summer: 'Summer',
  monsoon: 'Monsoon',
  autumn: 'Autumn',
};
