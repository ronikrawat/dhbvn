'use client';

import { useEffect, useState } from 'react';
import { Bell, BellRing, Check } from 'lucide-react';

interface OutageAlertButtonProps {
  districtId: number;
  label: string;
  storageKey: string;
}

export function OutageAlertButton({ label, storageKey }: OutageAlertButtonProps) {
  const [supported, setSupported] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setSupported(true);
      try {
        const saved = window.localStorage.getItem(`dhbvn_alert_${storageKey}`);
        if (saved === '1' && Notification.permission === 'granted') {
          setSubscribed(true);
        }
      } catch {
        // localStorage may be blocked in sandboxed iframes or strict private mode
      }
    }
  }, [storageKey]);

  async function handleToggle() {
    if (!supported) return;

    if (subscribed) {
      try {
        window.localStorage.removeItem(`dhbvn_alert_${storageKey}`);
      } catch {
        // ignore storage errors
      }
      setSubscribed(false);
      setStatusMsg('Alerts paused');
      setTimeout(() => setStatusMsg(null), 2500);
      return;
    }

    const perm = Notification.permission === 'granted'
      ? 'granted'
      : await Notification.requestPermission();

    if (perm === 'granted') {
      try {
        window.localStorage.setItem(`dhbvn_alert_${storageKey}`, '1');
      } catch {
        // ignore storage errors
      }
      setSubscribed(true);
      setStatusMsg('Browser alerts active');
      new Notification(`DHBVN Alerts Enabled — ${label}`, {
        body: `We'll alert you in this browser whenever new feeder outages or restorations update for ${label}. No phone number required.`,
        icon: '/icon.png',
      });
      setTimeout(() => setStatusMsg(null), 3500);
    } else {
      setStatusMsg('Enable notifications in browser settings');
      setTimeout(() => setStatusMsg(null), 3500);
    }
  }

  if (!supported) return null;

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border text-xs font-mono transition-colors ${
          subscribed
            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20'
            : 'bg-neutral-900 border-neutral-700 text-neutral-300 hover:border-primary-500/60 hover:text-primary-300'
        }`}
        title="Get instant browser alerts — no signup or phone number needed"
      >
        {subscribed ? <BellRing className="w-3.5 h-3.5 text-emerald-400" /> : <Bell className="w-3.5 h-3.5 text-primary-400" />}
        <span>{subscribed ? `Alerts On (${label})` : `Notify Me (${label})`}</span>
        {subscribed && <Check className="w-3 h-3 text-emerald-400" />}
      </button>
      {statusMsg && (
        <span className="text-[11px] font-mono text-neutral-400">{statusMsg}</span>
      )}
    </div>
  );
}
