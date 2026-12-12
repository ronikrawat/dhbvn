import Link from 'next/link';
import { DISTRICTS } from '@/lib/district';
import { routeForDistrictId, slugFor } from '@/lib/district-slug';
import { WAVE1_SECTORS, getSectorsForDistrict } from '@/lib/sectors';
import { SITE_URL } from '@/lib/dhbvn-config';
import { Phone, ExternalLink, HelpCircle, MapPin, Zap, ShieldAlert, Code2, History } from 'lucide-react';

interface SeoFooterProps {
  currentDistrictName?: string;
}

export function SeoFooter({ currentDistrictName }: SeoFooterProps) {
  const faqs = [
    {
      question: 'How can I check if there is a DHBVN power cut in my area right now?',
      answer:
        'Visit the DHBVN Power Cut Status Tracker (https://www.dhbvnpowercut.in/) and select your district, then search for your sector, colony, village, or feeder. Where available, you can see affected areas or feeder name, power cut start time, reason for the outage, expected restoration time (ERT), and last updated time. If your area is not listed, it may be a local transformer, pole, cable, or individual connection fault — contact DHBVN on 1912. Note: This tracker is an independent information service and is not the official DHBVN website.',
      render: () => (
        <div className="space-y-2 text-xs text-neutral-400 leading-relaxed">
          <p>
            Visit the{' '}
            <Link href="/" className="text-primary-400 hover:text-primary-300 underline">
              DHBVN Power Cut Status Tracker
            </Link>{' '}
            and select your district. You can then search for your sector, colony, village or feeder to check the available outage information.
          </p>
          <p>Where information is available, you can see:</p>
          <ul className="list-disc pl-4 space-y-0.5 text-neutral-300">
            <li>Affected areas or feeder name</li>
            <li>Power cut start time</li>
            <li>Reason for the outage, if reported</li>
            <li>Expected restoration time (ERT), if available</li>
            <li>Last updated time</li>
          </ul>
          <p>
            If your area is not listed, it does not necessarily mean there is no power cut. The problem may be limited to a local transformer, electricity pole, cable or individual connection. For confirmation or to report a power supply problem, contact DHBVN on <strong className="text-neutral-200">1912</strong>.
          </p>
          <p className="text-neutral-500 italic">
            Note: This tracker is an independent information service and is not the official DHBVN website.
          </p>
        </div>
      ),
    },
    {
      question: 'Why does the expected restoration time (ERT) show "Not specified"?',
      answer:
        '"Not specified" means that a restoration time is not available in the outage information currently displayed by the tracker. It does not mean that the power supply has been restored or that electricity will return shortly. This can happen during an unexpected feeder trip, an equipment fault, or an unscheduled breakdown when a restoration estimate has not yet been provided. Check the latest update time and remarks, or contact DHBVN on 1912 for an update.',
      render: () => (
        <div className="space-y-2 text-xs text-neutral-400 leading-relaxed">
          <p>
            &ldquo;Not specified&rdquo; means that a restoration time is not available in the outage information currently displayed by the tracker. It does not mean that the power supply has been restored or that electricity will return shortly.
          </p>
          <p>
            This can happen during an unexpected feeder trip, an equipment fault or an unscheduled breakdown, when a restoration estimate has not yet been provided.
          </p>
          <p>
            Check the latest update time and any remarks shown for the outage. If your area remains without electricity, contact DHBVN on <strong className="text-neutral-200">1912</strong> for an update.
          </p>
        </div>
      ),
    },
    {
      question: 'How long can a scheduled DHBVN power cut last?',
      answer:
        "As per DHBVN's published guidelines (Sales Circular SC No. D-04-2021), a scheduled power outage should normally not exceed 8 hours in a day, and electricity should preferably be restored by 6:00 PM. DHBVN may also inform consumers by SMS at least 24 hours in advance. For example, if a scheduled shutdown starts at 10:00 AM, supply would normally be expected to return by 6:00 PM. Unexpected faults and equipment breakdowns may require a different restoration time. If supply is not restored as expected, contact DHBVN on 1912 and keep your complaint reference number.",
      render: () => (
        <div className="space-y-2 text-xs text-neutral-400 leading-relaxed">
          <p>
            As per DHBVN&apos;s published guidelines, a scheduled power outage should normally not exceed <strong className="text-neutral-200">8 hours in a day</strong>, and electricity should preferably be restored by <strong className="text-neutral-200">6:00 PM</strong>.
          </p>
          <p>
            The scheduled interruption period should be mentioned in a public notice for the affected area. DHBVN may also inform consumers by SMS at least 24 hours in advance. For example, if a scheduled shutdown starts at 10:00 AM, supply would normally be expected to return by 6:00 PM.
          </p>
          <p>
            These guidelines relate to scheduled outages. Unexpected faults and equipment breakdowns may require a different restoration time. If the power supply is not restored as expected, contact DHBVN on <strong className="text-neutral-200">1912</strong> and keep your complaint reference number.
          </p>
          <p>
            Official reference:{' '}
            <a
              href="https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2021/SC_No._D-04-2021.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 underline"
            >
              DHBVN Scheduled Outage Guidelines (PDF)
            </a>
          </p>
        </div>
      ),
    },
    {
      question: 'Which districts in Haryana are covered by DHBVN and UHBVN?',
      answer:
        'Haryana has two electricity distribution companies: Dakshin Haryana Bijli Vitran Nigam (DHBVN) and Uttar Haryana Bijli Vitran Nigam (UHBVN). DHBVN covers 12 districts: Faridabad, Gurugram, Nuh, Palwal, Rewari, Mahendragarh, Bhiwani, Charkhi Dadri, Hisar, Fatehabad, Sirsa, and Jind. UHBVN covers 10 districts: Panchkula, Ambala, Yamunanagar, Kurukshetra, Kaithal, Karnal, Panipat, Sonipat, Rohtak, and Jhajjar. Check the name printed on your electricity bill or visit dhbvn.org.in / uhbvn.org.in.',
      render: () => (
        <div className="space-y-2 text-xs text-neutral-400 leading-relaxed">
          <p>
            Haryana has two electricity distribution companies: Dakshin Haryana Bijli Vitran Nigam (DHBVN) and Uttar Haryana Bijli Vitran Nigam (UHBVN).
          </p>
          <p>
            <strong className="text-neutral-200">DHBVN covers 12 districts:</strong> Faridabad, Gurugram, Nuh, Palwal, Rewari, Mahendragarh, Bhiwani, Charkhi Dadri, Hisar, Fatehabad, Sirsa, and Jind.
          </p>
          <p>
            <strong className="text-neutral-200">UHBVN covers 10 districts:</strong> Panchkula, Ambala, Yamunanagar, Kurukshetra, Kaithal, Karnal, Panipat, Sonipat, Rohtak, and Jhajjar.
          </p>
          <p>
            If you are unsure which electricity company supplies your area, check the name printed on your electricity bill. Official websites:{' '}
            <a
              href="https://www.dhbvn.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 underline"
            >
              DHBVN
            </a>{' '}
            and{' '}
            <a
              href="https://www.uhbvn.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 underline"
            >
              UHBVN
            </a>
            .
          </p>
        </div>
      ),
    },
    {
      question: 'How often is the DHBVN power cut status updated?',
      answer:
        'The tracker queries the official DHBVN operational outage feed every 5 minutes in real time. It displays active feeder outages, start times, reasons, and expected restoration windows.',
    },
    {
      question: 'What is the DHBVN toll-free electricity complaint number?',
      answer:
        'You can register an electricity complaint with DHBVN by calling their 24x7 toll-free helpline at 1912 or 1800-180-4334. You can also send an SMS with your 10-digit account number to 9212340005 or register via the official DHBVN portal.',
    },
    {
      question: 'Haryana me light kab aayegi today? (When will electricity come back in my area?)',
      answer:
        "Select your district (such as Gurgaon/Gurugram, Faridabad, Ballabgarh, or Hisar) and search your sector, colony, or feeder name to check the Expected Restoration Time (ERT) for today's electricity cut. For planned DHBVN power cut schedules, the exact end time is listed; for unscheduled faults, DHBVN updates the restoration time once linemen inspect the line.",
    },
    {
      question: 'Why is there a power cut in Gurgaon (Gurugram) or Faridabad today?',
      answer:
        'Most electricity issues in Gurgaon (Gurugram), Faridabad, and Ballabgarh happen for two reasons: scheduled DHBVN maintenance (transformer or line work) or unscheduled tripping caused by peak summer load, cable faults, or weather. Any reported reason appears directly next to your feeder on the live board.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="mt-16 pt-10 border-t border-neutral-800 text-neutral-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ── Helpline & Emergency Support ── */}
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-5 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-md bg-primary-500/10 text-primary-400 shrink-0 mt-0.5">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">
                DHBVN Electricity Helpline &amp; Complaints
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                For emergency power breakdown or billing grievances, contact official DHBVN support.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="tel:1912"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-primary-500/20 hover:bg-primary-500/30 text-primary-300 border border-primary-500/40 text-xs font-semibold font-mono transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Toll-Free: 1912
            </a>
            <Link
              href="/dhbvn-complaint"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/35 text-xs font-medium transition-colors"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              1912 &amp; CGRF Guide
            </Link>
            <Link
              href="/history"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium transition-colors"
            >
              <History className="w-3.5 h-3.5 text-primary-400" />
              Outage Archive
            </Link>
            <a
              href="https://dhbvn.org.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium transition-colors"
            >
              DHBVN Portal
              <ExternalLink className="w-3 h-3 text-neutral-400" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Sector & Colony Hub-and-Spoke Links (Wave 1) ── */}
      {(() => {
        const currentSlug = currentDistrictName ? slugFor(currentDistrictName) : '';
        const localSectors = getSectorsForDistrict(currentSlug);
        const fallbackKeys = new Set([
          'gurugram/sector-57',
          'gurugram/dlf-phase-3',
          'faridabad/ballabgarh',
          'faridabad/nit-3',
          'hisar/model-town',
          'rewari/dharuhera',
          'bhiwani/city-bhiwani',
          'sirsa/city-sirsa',
          'jind/city-jind',
          'palwal/palwal-city',
          'fatehabad/city-fatehabad',
          'mahendargarh/narnaul',
        ]);
        const sectorsToShow =
          localSectors.length > 0
            ? localSectors
            : WAVE1_SECTORS.filter((s) => fallbackKeys.has(`${s.districtSlug}/${s.slug}`));
        const heading = localSectors.length > 0
          ? `${currentDistrictName} Sector & Colony Power Cut Trackers`
          : 'Popular Haryana Sector & Town Trackers';

        return (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-primary-400" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
                {heading}
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {sectorsToShow.map((s) => (
                <Link
                  key={`${s.districtSlug}-${s.slug}`}
                  href={`/${s.districtSlug}/${s.slug}`}
                  className="px-3 py-2 rounded-md border border-neutral-800/80 bg-neutral-900/40 text-xs text-neutral-400 hover:text-foreground hover:border-primary-500/40 transition-colors flex items-center justify-between gap-2"
                >
                  <span className="truncate">
                    {localSectors.length > 0 ? s.name : `${s.name}, ${s.districtName}`}
                  </span>
                  <span className="text-[10px] font-mono text-primary-400/70 shrink-0">Live</span>
                </Link>
              ))}
            </div>
          </div>
        );
      })()}

      {/* ── District Directory (Internal Link Graph for Crawlers) ── */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-primary-400" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
            Haryana District Power Outage Trackers
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {DISTRICTS.map((d) => {
            const route = routeForDistrictId(d.id);
            const isCurrent = currentDistrictName === d.name;
            return (
              <Link
                key={d.id}
                href={route}
                className={`px-3 py-2 rounded-md border text-xs transition-colors flex items-center justify-between ${
                  isCurrent
                    ? 'border-primary-500/60 bg-primary-500/10 text-primary-300 font-medium'
                    : 'border-neutral-800/80 bg-neutral-900/40 text-neutral-400 hover:text-foreground hover:border-neutral-700'
                }`}
              >
                <span>{d.name}</span>
                <Zap className="w-3 h-3 opacity-40" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── Frequently Asked Questions (FAQ) ── */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="w-4 h-4 text-primary-400" />
          <h2 className="text-base font-semibold text-foreground">
            Frequently Asked Questions — Haryana Power Cut &amp; Light Kab Aayegi
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-lg border border-neutral-800/80 bg-neutral-900/30 p-4"
            >
              <h3 className="text-sm font-semibold text-foreground mb-2">
                {faq.question}
              </h3>
              {faq.render ? (
                faq.render()
              ) : (
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── RWA Embeddable Widget Snippet ── */}
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Code2 className="w-4 h-4 text-primary-400" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
            RWA &amp; Society Portal Widget ({currentDistrictName || 'Faridabad'})
          </h2>
        </div>
        <p className="text-xs text-neutral-400 mb-2">
          Embed live {currentDistrictName || 'Faridabad'} DHBVN power outage status on your RWA website or colony noticeboard:
        </p>
        <pre className="text-[11px] font-mono text-primary-300 bg-neutral-950 border border-neutral-800 rounded p-2.5 overflow-x-auto select-all">
{`<iframe src="${SITE_URL}/embed/${slugFor(currentDistrictName || 'Faridabad')}" width="100%" height="260" style="border:0;border-radius:8px;" loading="lazy" title="DHBVN Live Power Status"></iframe>`}
        </pre>
      </div>
    </section>
  );
}
