'use client';

import { useMemo } from 'react';
import { AlertCircle, CheckCircle2, Phone, Share2, RefreshCw } from 'lucide-react';
import { DHBVNData } from '@/lib/dhbvn-api';
import { useRemoteData } from '@/lib/use-remote-data';
import { OutageAlertButton } from '@/components/OutageAlertButton';
import { SITE_URL } from '@/lib/dhbvn-config';

interface SectorLiveStatusProps {
  districtId: number;
  districtName: string;
  sectorName: string;
  sectorSlug: string;
  districtSlug: string;
  matchTokens: string[];
  initialData?: DHBVNData[];
  initialFetchedAt?: string;
  catalogFeederCount?: number;
}

export function SectorLiveStatus({
  districtId,
  districtName,
  sectorName,
  sectorSlug,
  districtSlug,
  matchTokens,
  initialData,
  initialFetchedAt,
  catalogFeederCount,
}: SectorLiveStatusProps) {
  const [feed, retry] = useRemoteData<DHBVNData[]>(`/api/dhbvn?district=${districtId}`, {
    initialData,
  });
  const loading = feed.status === 'loading';
  const error = feed.status === 'error' ? feed.error : null;
  const rows = feed.status === 'ready' ? feed.data : [];

  const sectorMatches = useMemo(() => {
    const tokens = matchTokens.map(t => t.toUpperCase());
    return rows.filter(r => {
      const hay = `${r.feeder} ${r.areas.join(' ')} ${r.reason}`.toUpperCase();
      return tokens.some(tok => hay.includes(tok));
    });
  }, [rows, matchTokens]);

  const pageUrl = `${SITE_URL}/${districtSlug}/${sectorSlug}`;

  return (
    <div className="rounded-sm board-panel p-5 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-neutral-800">
        <div>
          <p className="eyebrow text-primary-400 mb-1">
            DHBVN TELEMETRY · {initialFetchedAt ? `SNAPSHOT ${initialFetchedAt}` : 'POLLED EVERY 5 MIN'}
          </p>
          <h2 className="text-lg font-display font-semibold text-foreground">
            {sectorName}, {districtName} — Current Grid Status
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <OutageAlertButton
            districtId={districtId}
            label={sectorName}
            storageKey={`${districtSlug}_${sectorSlug}`}
          />
          <a
            href="tel:1912"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-primary-500/15 hover:bg-primary-500/25 border border-primary-500/40 text-primary-300 text-xs font-mono font-semibold transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            Call 1912
          </a>
        </div>
      </div>

      {loading && (
        <div className="py-6 text-xs font-mono text-primary-400 animate-pulse">
          Checking live DHBVN feeders for {sectorName}…
        </div>
      )}

      {error && (
        <div className="py-4 flex items-center justify-between gap-3 text-xs text-error-400">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            Unable to reach DHBVN live feed right now.
          </span>
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-mono"
          >
            <RefreshCw className="w-3 h-3" /> Retry
          </button>
        </div>
      )}

      {!loading && !error && sectorMatches.length === 0 && catalogFeederCount === 0 && (
        <div className="flex items-start gap-3 p-4 rounded-sm border border-amber-500/30 bg-amber-950/15">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-amber-300">
              District-Level Status Only — No Dedicated Feeder Mapping for {sectorName}
            </p>
            <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
              No dedicated feeder mapping is currently available in our public catalog for {sectorName}, so locality-specific outage status cannot be confirmed automatically.{' '}
              {rows.length > 0
                ? `Across ${districtName}, ${rows.length} feeder outage(s) are currently reported in the live DHBVN feed.`
                : `Across ${districtName}, no feeder outages are currently reported in the live DHBVN feed.`}{' '}
              Check the full {districtName} live board for your colony or feeder name, or call toll-free{' '}
              <a href="tel:1912" className="text-primary-400 underline font-mono">1912</a>{' '}
              to confirm supply status for your connection.
            </p>
          </div>
        </div>
      )}

      {!loading && !error && sectorMatches.length === 0 && catalogFeederCount !== 0 && (
        <div className="flex items-start gap-3 p-4 rounded-sm border border-emerald-500/30 bg-emerald-950/15">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-emerald-300">
              No Active Feeder Outage Reported in {sectorName}
            </p>
            <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
              {rows.length > 0
                ? `${rows.length} feeder outage(s) are active elsewhere in ${districtName}, but none currently match ${sectorName} feeders.`
                : `All monitored 11kV/33kV feeders across ${districtName} are currently operational.`}{' '}
              If your building has no power, it may be a local distribution transformer (DT) fuse or phase fault — report directly on toll-free{' '}
              <a href="tel:1912" className="text-primary-400 underline font-mono">1912</a>.
            </p>
          </div>
        </div>
      )}

      {!loading && !error && sectorMatches.length > 0 && (
        <div className="space-y-3">
          {sectorMatches.map((item, idx) => {
            const shareText = `⚡ DHBVN Power Cut Alert (${sectorName}, ${districtName})\n📍 Feeder: ${item.feeder}\n🏙️ Areas: ${item.areas.join(', ') || sectorName}\n⏰ Started: ${item.start_time}\n⏳ Est. Restore: ${item.restoration_time || 'Pending inspection'}\n🔗 Live status: ${pageUrl}`;
            return (
              <div key={`${item.feeder}-${idx}`} className="p-4 rounded-sm border border-error-500/30 bg-error-500/5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-mono font-semibold text-error-300">{item.feeder}</p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {item.areas.map(a => (
                        <span key={a} className="font-mono text-[11px] bg-neutral-900 border border-neutral-800 px-1.5 py-0.5 rounded-sm text-neutral-300">
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-1 rounded shrink-0 hover:bg-emerald-500/20"
                  >
                    <Share2 className="w-3 h-3" /> Share
                  </a>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3 text-xs font-mono">
                  <div>
                    <span className="text-neutral-500 block uppercase text-[10px]">Started</span>
                    <span className="text-neutral-200">{item.start_time}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block uppercase text-[10px]">Est. Restore</span>
                    <span className="text-amber-300">{item.restoration_time || 'Not specified'}</span>
                  </div>
                  {item.reason && (
                    <div className="col-span-2 sm:col-span-1">
                      <span className="text-neutral-500 block uppercase text-[10px]">Reason</span>
                      <span className="text-neutral-300">{item.reason}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
