import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, History, ShieldAlert } from 'lucide-react';
import { SITE_URL } from '@/lib/dhbvn-config';
import { DISTRICTS } from '@/lib/district';
import { slugFor } from '@/lib/district-slug';
import { SeoFooter } from '@/components/SeoFooter';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'DHBVN Outage History — South Haryana Feeder Archive',
  description:
    'Browse historical DHBVN power outage logs across all 12 South Haryana districts: Faridabad, Gurugram, Hisar, Rewari, Bhiwani, Sirsa & more.',
  alternates: { canonical: `${SITE_URL}/history` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/history`,
    title: 'DHBVN Outage History — South Haryana Feeder Archive',
    description: 'Historical DHBVN power cut records across all 12 South Haryana districts.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DHBVN Outage History — South Haryana Feeder Archive',
    description: 'Browse historical DHBVN power outage logs across Haryana.',
  },
};

export default function HistoryHome() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Outage History', item: `${SITE_URL}/history` },
    ],
  };

  return (
    <main className="min-h-screen bg-background text-foreground max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-neutral-400 mb-6">
        <Link href="/" className="hover:text-primary-400 inline-flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" /> DHBVN Home
        </Link>
        <span>/</span>
        <span className="text-neutral-200">Outage History</span>
      </nav>

      <header className="mb-8 pb-6 border-b border-neutral-800/80">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-primary-400 mb-2">
          <History className="w-4 h-4" />
          <span>SOUTH HARYANA · ARCHIVED TELEMETRY</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-foreground">
          DHBVN Power Outage History — District Archives
        </h1>
        <p className="mt-3 text-sm text-neutral-400 max-w-3xl leading-relaxed">
          Select a DHBVN district below to inspect past 11kV and 33kV feeder shutdowns, breakdown reasons, start timestamps, and restoration durations collected every 5 minutes from DHBVN operational logs.
        </p>
        <div className="mt-4">
          <Link
            href="/dhbvn-complaint"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300"
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Need to report a recurring feeder fault? View 1912 &amp; CGRF Guide →
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-12" aria-label="District Outage History Links">
        {DISTRICTS.map((d) => {
          const slug = slugFor(d.name);
          return (
            <Link
              key={d.id}
              href={`/${slug}/history`}
              className="group p-4 rounded-sm board-panel hover:border-primary-500/50 transition-all flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-base font-display font-semibold text-foreground group-hover:text-primary-300 transition-colors">
                  {d.name} Outage History
                </p>
                <p className="text-xs text-neutral-400 mt-0.5 font-mono">
                  Searchable feeder logs &amp; CSV export
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-primary-400 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          );
        })}
      </section>

      <SeoFooter />
      <SiteFooter />
    </main>
  );
}
