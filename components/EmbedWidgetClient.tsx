'use client';

import { CheckCircle2, AlertTriangle, ExternalLink, Zap } from 'lucide-react';
import { DHBVNData } from '@/lib/dhbvn-api';
import { useRemoteData } from '@/lib/use-remote-data';
import { routeForDistrictId } from '@/lib/district-slug';
import { SITE_URL } from '@/lib/dhbvn-config';

interface EmbedWidgetClientProps {
  districtId: number;
  districtName: string;
}

export function EmbedWidgetClient({ districtId, districtName }: EmbedWidgetClientProps) {
  const [feed] = useRemoteData<DHBVNData[]>(`/api/dhbvn?district=${districtId}`);
  const loading = feed.status === 'loading';
  const rows = feed.status === 'ready' ? feed.data : [];
  const targetUrl = `${SITE_URL}${routeForDistrictId(districtId)}`;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-4 font-sans">
      <div className="max-w-md mx-auto rounded-md border border-neutral-800 bg-neutral-900/90 p-4 shadow-lg">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary-400 shrink-0" />
            <span className="font-semibold text-sm">{districtName} Live Power Status</span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-800 text-neutral-300">
            DHBVN
          </span>
        </div>

        <div className="py-3">
          {loading ? (
            <p className="text-xs font-mono text-neutral-400">Checking live feeders…</p>
          ) : rows.length === 0 ? (
            <div className="flex items-center gap-2 text-emerald-400 text-xs">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>All monitored feeders in {districtName} are operational.</span>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{rows.length} feeder(s) currently affected</span>
              </div>
              <ul className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {rows.slice(0, 5).map((r, i) => (
                  <li key={`${r.feeder}-${i}`} className="text-xs bg-neutral-950/70 border border-neutral-800/80 rounded px-2.5 py-1.5">
                    <span className="font-mono text-neutral-200 block truncate">{r.feeder}</span>
                    <span className="text-[11px] text-neutral-400 block truncate">
                      {r.areas.join(', ') || 'Area update pending'} · Est: {r.restoration_time || 'Not specified'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="pt-2.5 border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400">
          <span>Updated every 5 min</span>
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary-400 hover:text-primary-300 font-medium"
          >
            Full {districtName} Tracker
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
