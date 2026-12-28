// Append-only outage history for ML / analytics.
// Each row is deduped by (district_id, feeder, start_time) via unique index.

import { and, desc, eq, ilike, or, sql } from 'drizzle-orm';
import type { DHBVNData } from '../dhbvn-api';
import { getDb } from './db';
import { outageHistory } from './schema';

export interface HistoryPageRow {
  id: number;
  districtId: number;
  feeder: string;
  startTime: string;
  restorationTime: string;
  reason: string;
  createdAt: string;
}

export interface InitialHistoryData {
  rows: HistoryPageRow[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Save a batch of raw outage rows to the history table using a single
 * multi-row INSERT. Dedup is handled by the unique index on
 * (district_id, feeder, start_time).
 *
 * Returns the number of rows actually inserted (skipped duplicates excluded).
 *
 * This function should NEVER throw — callers wrap it in fire-and-forget.
 */
export async function saveOutageBatch(
  districtId: number,
  rows: DHBVNData[]
): Promise<number> {
  if (rows.length === 0) return 0;
  const db = getDb();
  if (!db) return 0;

  try {
    const inserted = await db.insert(outageHistory)
      .values(
        rows.map(row => ({
          districtId,
          feeder: row.feeder,
          startTime: row.start_time,
          restorationTime: row.restoration_time,
          reason: row.reason,
        }))
      )
      .onConflictDoNothing()
      .returning({ insertedId: outageHistory.id });

    return inserted.length;
  } catch (error) {
    console.error(`Failed to insert outage batch (${rows.length} rows, district ${districtId}):`, error);
    return 0;
  }
}

/**
 * Fetch the initial page of outage history for SSR on /[district]/history
 * so crawlers see real historical records instead of a client loading state.
 * Never throws; returns undefined during build or if DB is unavailable.
 */
export async function getInitialDistrictHistory(
  districtId: number,
  pageSize = 50
): Promise<InitialHistoryData | undefined> {
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return undefined;
  }
  const db = getDb();
  if (!db) return undefined;

  try {
    const [rows, countRows] = await Promise.all([
      db
        .select({
          id: outageHistory.id,
          districtId: outageHistory.districtId,
          feeder: outageHistory.feeder,
          startTime: outageHistory.startTime,
          restorationTime: outageHistory.restorationTime,
          reason: outageHistory.reason,
          createdAt: outageHistory.createdAt,
        })
        .from(outageHistory)
        .where(eq(outageHistory.districtId, districtId))
        .orderBy(desc(outageHistory.startTime))
        .limit(pageSize),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(outageHistory)
        .where(eq(outageHistory.districtId, districtId)),
    ]);

    const total = countRows[0]?.count ?? rows.length;
    return {
      rows: rows.map((r) => ({
        ...r,
        createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : String(r.createdAt),
      })),
      total,
      page: 1,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    };
  } catch (error) {
    console.error(`Failed to fetch initial history for district ${districtId}:`, error);
    return undefined;
  }
}

/**
 * Fetch recent historical outages matching a sector's feeder/area tokens.
 * Gives each sector page unique, data-rich content even when no outage is active.
 * Never throws; returns [] during build or if DB is unavailable.
 */
export async function getRecentSectorHistory(
  districtId: number,
  matchTokens: string[],
  limit = 8
): Promise<HistoryPageRow[]> {
  if (process.env.NEXT_PHASE === 'phase-production-build' || matchTokens.length === 0) {
    return [];
  }
  const db = getDb();
  if (!db) return [];

  try {
    const tokenFilters = matchTokens
      .map((t) => t.trim())
      .filter(Boolean)
      .flatMap((token) => [
        ilike(outageHistory.feeder, `%${token}%`),
        ilike(outageHistory.reason, `%${token}%`),
      ]);

    if (tokenFilters.length === 0) return [];

    const rows = await db
      .select({
        id: outageHistory.id,
        districtId: outageHistory.districtId,
        feeder: outageHistory.feeder,
        startTime: outageHistory.startTime,
        restorationTime: outageHistory.restorationTime,
        reason: outageHistory.reason,
        createdAt: outageHistory.createdAt,
      })
      .from(outageHistory)
      .where(and(eq(outageHistory.districtId, districtId), or(...tokenFilters)!))
      .orderBy(desc(outageHistory.startTime))
      .limit(limit);

    return rows.map((r) => ({
      ...r,
      createdAt: r.createdAt instanceof Date ? r.createdAt.toISOString() : String(r.createdAt),
    }));
  } catch (error) {
    console.error(`Failed to fetch sector history for district ${districtId}:`, error);
    return [];
  }
}
