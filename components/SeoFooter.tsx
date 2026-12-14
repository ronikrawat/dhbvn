import Link from 'next/link';
import { DISTRICTS } from '@/lib/district';
import { routeForDistrictId, slugFor } from '@/lib/district-slug';
import { WAVE1_SECTORS, getSectorsForDistrict } from '@/lib/sectors';
import { SITE_URL } from '@/lib/dhbvn-config';
import { GURUGRAM_FAQS } from '@/lib/gurugram-faqs';
import { getDistrictFaqs } from '@/lib/district-faqs';
import { Phone, ExternalLink, HelpCircle, MapPin, Zap, ShieldAlert, Code2, History } from 'lucide-react';

interface SeoFooterProps {
  currentDistrictName?: string;
}

export function SeoFooter({ currentDistrictName }: SeoFooterProps) {
  const isFaridabad = currentDistrictName === 'Faridabad';
  const isGurugram = currentDistrictName === 'Gurugram';
  const otherDistrictFaqs = !isFaridabad && !isGurugram ? getDistrictFaqs(currentDistrictName) : [];
  const hasDistrictSpecificFaqs = isFaridabad || isGurugram || otherDistrictFaqs.length > 0;

  type FaqItem = {
    question: string;
    answer: string;
    render?: () => React.ReactNode;
  };

  const faridabadFaqs: FaqItem[] = [
    {
      question: 'When will electricity come back in Faridabad?',
      answer:
        'Electricity restoration time in Faridabad depends on the cause of the outage and the affected feeder. Check the live Faridabad power cut status above to see whether DHBVN has reported an outage, which areas are affected, and whether an expected restoration time (ERT) is available. If a restoration time is displayed, treat it as the latest available estimate, not a guaranteed switching-on time. If the ERT is marked "Not specified", a confirmed restoration estimate is not currently available.',
    },
    {
      question: 'Why is there a power cut in Faridabad today?',
      answer:
        'Power cuts in Faridabad may occur due to scheduled maintenance, feeder faults, damaged distribution lines, transformer problems, cable damage, or other electricity-network issues. Check the outage remarks on this page to see whether DHBVN has reported a specific reason. If no reason is listed, the cause has not been established by the information currently available to this tracker.',
    },
    {
      question: 'When is electricity coming back in my area?',
      answer:
        'Find your sector, colony, village, or feeder in the affected-area details above to check which feeder is reporting an outage and whether an expected restoration time is available. If your locality is not listed, your problem may involve a local transformer, distribution cable, or individual connection not reflected in feeder-level data — contact DHBVN on 1912 for a connection-specific update.',
    },
    {
      question: 'When will electricity come back in my area today in Faridabad?',
      answer:
        'For an outage happening today, check the latest reported update and its timestamp before relying on an earlier restoration estimate, and use any revised ERT or outage remarks shown by DHBVN. If there is no current estimate, there is no verified restoration time in the tracker — contact DHBVN on 1912 or 1800-180-4334 to register a complaint and request an area update.',
    },
  ];

  const gurugramFaqs: FaqItem[] = GURUGRAM_FAQS.map((g) => ({
    question: g.question,
    answer: g.answer,
    render: () => (
      <div className="space-y-2 text-xs text-neutral-400 leading-relaxed">
        {g.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    ),
  }));

  const generalFaqs: FaqItem[] = [
    ...(!hasDistrictSpecificFaqs
      ? [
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
        ]
      : []),
    {
      question: 'Why does Expected Restoration Time show "Not specified"?',
      answer:
        '"Not specified" means that a restoration estimate is not present in the outage information currently available to this tracker. It does not confirm that electricity has been restored or that power will return shortly. Check the latest outage remarks and update time for any new information, or contact DHBVN on 1912 for a connection-specific update if your area remains without electricity.',
    },
    {
      question: 'What is the difference between scheduled maintenance and a breakdown?',
      answer:
        "Scheduled maintenance is planned work announced in advance, whereas a breakdown is an unplanned interruption caused by a line, cable, or equipment fault. Under DHBVN's scheduled-outage circular (SC No. D-04-2021), planned shutdowns should normally not exceed 8 hours in a day and should preferably be restored by 6:00 PM; for unexpected breakdowns, Haryana Right to Service timelines vary by fault category (such as fuse-off, overhead line, underground cable, or transformer failure) and urban vs. rural area, rather than carrying a single guaranteed restoration time.",
      render: () => (
        <div className="space-y-2 text-xs text-neutral-400 leading-relaxed">
          <p>
            Scheduled maintenance is planned work announced in advance, while a breakdown is an unplanned interruption from a line, cable, or equipment fault.
          </p>
          <p>
            For <strong className="text-neutral-200">scheduled outages</strong>, DHBVN circular{' '}
            <a
              href="https://dhbvn.org.in/staticContent/saleregulation/salecircular/circular2021/SC_No._D-04-2021.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 underline"
            >
              SC No. D-04-2021
            </a>{' '}
            states planned shutdowns should normally not exceed 8 hours in a day and should preferably be restored by 6:00 PM.
          </p>
          <p>
            For <strong className="text-neutral-200">unplanned breakdowns</strong>, Haryana Right to Service timelines depend on fault category and urban/rural area (see{' '}
            <a
              href="https://dhbvn.org.in/staticContent/new/RTS/Timelines_Authorities.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 underline"
            >
              DHBVN RTS Timelines
            </a>
            ) — actual restoration varies by fault severity.
          </p>
        </div>
      ),
    },
    {
      question: 'How often is the DHBVN power cut status updated?',
      answer:
        'The dashboard polls DHBVN every 5 minutes while open (backed by a 5-minute CDN cache). There are three distinct timestamps: the feed refresh interval (5 minutes), the "updated HH:mm" check time shown on the board, and the original DHBVN outage Start Time logged when the outage was reported.',
    },
    {
      question: 'What is the DHBVN toll-free electricity complaint number?',
      answer:
        'You can register an electricity complaint with DHBVN by calling their 24x7 toll-free helpline at 1912 or 1800-180-4334, or via the official DHBVN portal (dhbvn.org.in).',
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
    ...(!hasDistrictSpecificFaqs
      ? [
          {
            question: 'Haryana me light kab aayegi today? (When will electricity come back in my area?)',
            answer:
              "Select your district and search your sector, colony, or feeder name to check the Expected Restoration Time (ERT) for today's electricity cut. For planned DHBVN schedules, the listed end time is shown; for unscheduled faults, DHBVN updates the estimate once the fault is assessed.",
          },
        ]
      : []),
  ];

  const otherDistrictFaqItems: FaqItem[] = otherDistrictFaqs.map((d) => ({
    question: d.question,
    answer: d.answer,
    render: () => (
      <div className="space-y-2 text-xs text-neutral-400 leading-relaxed">
        {d.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    ),
  }));

  const faqs = isFaridabad
    ? [...faridabadFaqs, ...generalFaqs]
    : isGurugram
      ? [...gurugramFaqs, ...generalFaqs]
      : otherDistrictFaqItems.length > 0
        ? [...otherDistrictFaqItems, ...generalFaqs]
        : generalFaqs;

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
            {isGurugram
              ? 'Frequently Asked Questions About Power Cuts in Gurugram'
              : otherDistrictFaqItems.length > 0
                ? `Frequently Asked Questions About Power Cuts in ${currentDistrictName}`
                : 'Frequently Asked Questions — Haryana Power Cut & Light Kab Aayegi'}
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
