import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, MessageSquare, ShieldAlert, ArrowLeft, Zap, CheckCircle2, FileText, Mail, ExternalLink } from 'lucide-react';
import { SITE_URL } from '@/lib/dhbvn-config';
import { DISTRICTS } from '@/lib/district';
import { routeForDistrictId } from '@/lib/district-slug';
import { SiteFooter } from '@/components/SiteFooter';

const CANONICAL = `${SITE_URL}/dhbvn-complaint`;

export const metadata: Metadata = {
  title: 'DHBVN Complaint Number 1912 – 24x7 Helpline & Status Check',
  description:
    "Find DHBVN's 24x7 electricity complaint numbers: 1912 and 1800-180-4334. Learn how to register a complaint, check its status, email DHBVN and escalate unresolved issues through CGRF.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: 'article',
    url: CANONICAL,
    title: 'DHBVN Complaint Number 1912 – 24x7 Helpline & Status Check',
    description:
      "Find DHBVN's 24x7 electricity complaint numbers: 1912 and 1800-180-4334. Register a complaint, check its status, email DHBVN, and escalate via CGRF.",
  },
};

const FAQS = [
  {
    q: 'What is the 24x7 toll-free DHBVN electricity complaint number?',
    a: 'You can call 1912 (toll-free across Haryana) or 1800-180-4334 from any mobile or landline 24x7 to register a no-supply, transformer fault, or voltage fluctuation complaint with DHBVN.',
  },
  {
    q: 'How can I register a DHBVN complaint via SMS or mobile app?',
    a: 'Send an SMS with your 10-digit Consumer Account Number to 9212340005, or use the official DHBVN Bijli Suvidha App (Android/iOS) to log a complaint and track its docket number.',
  },
  {
    q: 'How do I check if my area has a feeder-level outage before calling 1912?',
    a: 'Check our live DHBVN Outage Tracker for your district first. If your 11kV feeder is listed, DHBVN SCADA has already logged the fault; if not, it is likely a local transformer fuse or service cable issue requiring a 1912 docket.',
  },
  {
    q: 'What should I do if my 1912 complaint is closed without power restoration?',
    a: 'Escalate with your docket number to your local Sub-Divisional Officer (SDO), then Executive Engineer (XEN), Superintending Engineer (SE), and finally the Consumer Grievances Redressal Forum (CGRF) in Gurugram or Hisar.',
  },
];

export default function DhbvnComplaintPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'DHBVN Complaint Guide', item: CANONICAL },
    ],
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${CANONICAL}#howto`,
    name: 'How to Register a DHBVN Power Cut Complaint (1912)',
    totalTime: 'PT3M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Check Live Feeder Status',
        text: 'Check your district and sector on www.dhbvnpowercut.in to verify if a 11kV/33kV feeder outage is already logged by DHBVN.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Locate Your 10-Digit Account Number',
        text: 'Find your 10-digit DHBVN Consumer Account ID on your electricity bill.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Call 1912 or SMS 9212340005',
        text: 'Dial toll-free 1912 or 1800-180-4334 (or SMS your 10-digit account ID to 9212340005) and save the complaint docket number.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Escalate to SDO / CGRF if Unresolved',
        text: 'If power is not restored within HERC timelines, escalate with your docket number to your local SDO, XEN, or DHBVN CGRF.',
      },
    ],
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-neutral-400 mb-6">
          <Link href="/" className="hover:text-primary-400 inline-flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> Live Outage Tracker
          </Link>
          <span>/</span>
          <span className="text-neutral-200">DHBVN Complaint Guide</span>
        </nav>

        <header className="mb-8">
          <p className="eyebrow text-primary-400 mb-2">SOUTH HARYANA CONSUMER HELP DESK</p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            DHBVN Complaint Number (1912), Status Check &amp; CGRF Escalation
          </h1>
          <p className="text-sm text-neutral-400 mt-3 leading-relaxed">
            Complete guide for Dakshin Haryana Bijli Vitran Nigam (DHBVN) consumers in Gurugram, Faridabad, Hisar, Rewari, Bhiwani, Sirsa, Jind, Fatehabad, Palwal, Nuh, Mahendragarh, and Charkhi Dadri.
          </p>
        </header>

        {/* Section 1: Quick Helpline Strip */}
        <section aria-labelledby="helpline-heading" className="mb-10">
          <h2 id="helpline-heading" className="text-xl font-display font-semibold mb-3">
            DHBVN Electricity Complaint Helpline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <a
              href="tel:1912"
              className="p-4 rounded-sm board-panel border border-primary-500/40 bg-primary-500/10 hover:bg-primary-500/15 transition-colors"
            >
              <div className="flex items-center gap-2 text-primary-300 font-mono text-xs mb-1">
                <Phone className="w-4 h-4" /> 24x7 TOLL-FREE
              </div>
              <p className="text-2xl font-mono font-bold text-foreground">1912</p>
              <p className="text-xs text-neutral-400 mt-1">24x7 toll-free complaint helpline</p>
            </a>

            <a
              href="tel:18001804334"
              className="p-4 rounded-sm board-panel hover:border-neutral-700 transition-colors"
            >
              <div className="flex items-center gap-2 text-neutral-300 font-mono text-xs mb-1">
                <Phone className="w-4 h-4 text-primary-400" /> ALT TOLL-FREE
              </div>
              <p className="text-xl font-mono font-bold text-foreground">1800-180-4334</p>
              <p className="text-xs text-neutral-400 mt-1">Alternative toll-free number</p>
            </a>

            <a
              href="mailto:1912@dhbvn.org.in"
              className="p-4 rounded-sm board-panel hover:border-neutral-700 transition-colors"
            >
              <div className="flex items-center gap-2 text-neutral-300 font-mono text-xs mb-1">
                <Mail className="w-4 h-4 text-primary-400" /> EMAIL
              </div>
              <p className="text-base font-mono font-bold text-foreground break-all">1912@dhbvn.org.in</p>
              <p className="text-xs text-neutral-400 mt-1">Official complaint email</p>
            </a>

            <div className="p-4 rounded-sm board-panel">
              <div className="flex items-center gap-2 text-neutral-300 font-mono text-xs mb-1">
                <MessageSquare className="w-4 h-4 text-emerald-400" /> WHATSAPP / SMS
              </div>
              <p className="text-lg font-mono font-bold text-foreground">8813999708</p>
              <p className="text-xs text-neutral-400 mt-1">WhatsApp · SMS: <span className="font-mono text-neutral-300">9212340005</span></p>
            </div>
          </div>
          <p className="text-[11px] text-neutral-400 mt-2.5">
            Contact details verified against DHBVN&apos;s published information. Source:{' '}
            <a
              href="https://www.dhbvn.org.in/contact-us"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 underline"
            >
              Official DHBVN contact page
            </a>.
          </p>
        </section>

        {/* Section 2: Check Live Outage Before Complaining */}
        <section className="p-5 rounded-sm board-panel mb-10 border border-emerald-500/25">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary-400" />
            <h2 className="text-lg font-display font-semibold">
              Step 0: Check Live Feeder Outages First (Avoid 1912 Hold Queues)
            </h2>
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed mb-4">
            During summer peak AC load or monsoon tripping, 1912 lines often have 5–10 minute queues. Check your district’s live DHBVN feeder dashboard first to see if a 11kV or 33kV feeder shutdown is already active in your sector:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {DISTRICTS.map(d => (
              <Link
                key={d.id}
                href={routeForDistrictId(d.id)}
                className="px-3 py-2 rounded-sm border border-neutral-800 bg-neutral-900/60 hover:border-primary-500/50 text-xs text-neutral-300 hover:text-foreground transition-colors"
              >
                {d.name} Live Status →
              </Link>
            ))}
          </div>
        </section>

        {/* Section 3: Step-by-step registration */}
        <section className="space-y-4 mb-10">
          <h2 className="text-xl font-display font-semibold">
            How to Register &amp; Track a DHBVN Bijli Complaint Online or by Phone
          </h2>
          <div className="p-5 rounded-sm board-panel space-y-3 text-sm text-neutral-300 leading-relaxed">
            <p>
              <strong>1. Keep Your 10-Digit Account Number Ready:</strong> Every DHBVN bill carries a 10-digit Account ID (found at the top right of your paper or PDF bill). This immediately maps your call or SMS to your exact sub-division, feeder, and distribution transformer.
            </p>
            <p>
              <strong>2. Call 1912 or Use Bijli Suvidha App:</strong> Dial 1912 (select Hindi/English) or open the official <em>DHBVN Bijli Suvidha</em> mobile app → <em>Register Complaint</em> → select category (<em>No Current / Transformer Burnt / Voltage Fluctuation / Meter Fault</em>).
            </p>
            <p>
              <strong>3. Save the Docket / Reference Number:</strong> DHBVN sends an SMS confirmation with a complaint docket number and assigned Junior Engineer (JE) / lineman contact. Never share OTPs or pay private cash to linemen for standard HT/LT restoration.
            </p>
            <p>
              <strong>4. Check Complaint Status:</strong> Call 1912 again and enter your docket number, or check status inside the Bijli Suvidha App / <a href="https://dhbvn.org.in" target="_blank" rel="noopener noreferrer" className="text-primary-400 underline">dhbvn.org.in</a> consumer portal.
            </p>
          </div>

          {/* Complaint Status Check (Expanded) */}
          <div className="p-5 rounded-sm board-panel space-y-3 text-sm text-neutral-300 leading-relaxed border border-neutral-800">
            <h3 className="text-base font-display font-semibold text-foreground">
              How to Check DHBVN Complaint Status Online
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-neutral-300">
              <li>Register your electricity complaint through DHBVN (1912, 1800-180-4334, SMS 9212340005, or Bijli Suvidha App).</li>
              <li>Keep the complaint acknowledgement or <strong>Case ID / docket number</strong>.</li>
              <li>Open the official DHBVN Consumer Help System or the official status-tracking portal below.</li>
              <li>Enter your <strong>Account Number</strong> or <strong>Case ID</strong>.</li>
              <li>Check the current status of your complaint.</li>
            </ol>
            <p className="text-xs text-neutral-400">
              Note: The official tracking process may require consumer login or account verification depending on the portal.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://chs.dhbvn.org.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-primary-500/15 border border-primary-500/40 text-primary-300 text-xs font-mono hover:bg-primary-500/25 transition-colors"
              >
                Open DHBVN Consumer Help System <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://trustbill.dhbvn.org.in/CheckStatus.aspx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-mono transition-colors"
              >
                DHBVN Track Status <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* District Helpline Clarification */}
          <div className="p-5 rounded-sm board-panel space-y-2 text-sm text-neutral-300 leading-relaxed">
            <h3 className="text-base font-display font-semibold text-foreground">
              Do consumers in Faridabad, Gurugram, Hisar, Sirsa, Rewari and other DHBVN districts use the same complaint number?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Yes. <strong>1912</strong> and <strong>1800-180-4334</strong> are DHBVN&apos;s central 24x7 electricity complaint channels across all South Haryana districts (including Gurugram, Faridabad, Hisar, Sirsa, Rewari, Bhiwani, Fatehabad, Jind, Mahendragarh, Charkhi Dadri, Palwal, and Nuh). Local operational officers (JE, SDO, XEN) and complaint centres differ by district and division.
            </p>
          </div>
        </section>

        {/* Section 4: CGRF Escalation Ladder */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-display font-semibold">
              DHBVN Escalation Ladder: SDO → XEN → SE → CGRF &amp; Ombudsman
            </h2>
          </div>
          <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
            If your 1912 complaint is closed prematurely or unresolved beyond HERC (Haryana Electricity Regulatory Commission) Standards of Performance timelines, escalate sequentially:
          </p>
          <div className="rounded-sm board-panel overflow-hidden divide-y divide-neutral-800/70 text-xs sm:text-sm">
            {[
              { level: 'Tier 1 · JE / Complaint Centre', window: '0–4 Hours', detail: 'Local 11kV/LT fuse, jumper, or service cable fault. Track via 1912 docket number.' },
              { level: 'Tier 2 · SDO (Sub-Divisional Officer)', window: '4–24 Hours', detail: 'Contact your local Operation Sub-Division SDO with docket number if feeder or transformer replacement stalls.' },
              { level: 'Tier 3 · XEN & SE (Operation Circle)', window: '24–48 Hours', detail: 'Divisional Executive Engineer (e.g., City Gurgaon, Old Faridabad, NIT, No. 1 Hisar) & Superintending Engineer.' },
              { level: 'Tier 4 · CGRF (Consumer Grievances Redressal Forum)', window: 'Billing / Prolonged Outage', detail: 'Formal written grievance for wrongful billing, delayed connections, or repeated unaddressed outages (DHBVN Vidyut Sadan, Hisar / Gurugram).' },
              { level: 'Tier 5 · Electricity Ombudsman, Haryana (HERC)', window: 'Appeal within 30 days', detail: 'If unsatisfied with the CGRF order, file an appeal with the Electricity Ombudsman, Panchkula.' },
            ].map((tier, i) => (
              <div key={i} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-foreground">{tier.level}</p>
                  <p className="text-xs text-neutral-400 mt-0.5">{tier.detail}</p>
                </div>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-neutral-800 text-primary-300 shrink-0 self-start sm:self-center">
                  {tier.window}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Hinglish Quick Help */}
        <section className="p-5 rounded-sm board-panel mb-10">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-primary-400" />
            <h2 className="text-lg font-display font-semibold">
              Bijli Complaint Kaise Karein? (Hinglish Quick Guide)
            </h2>
          </div>
          <p className="text-xs text-neutral-300 leading-relaxed">
            Agar aapke ghar ya sector mein light chali gayi hai aur scheduled cut nahi hai, toh sabse pehle upar apne district ke <strong>Live Status</strong> par feeder check karein. Agar feeder operational dikha raha hai, toh turant <strong>1912</strong> par call karein aur apna 10-digit bijli account number daalkar complaint docket banayein.
          </p>
        </section>

        {/* FAQs */}
        <section className="space-y-3">
          <h2 className="text-xl font-display font-semibold mb-3">
            Frequently Asked Questions — DHBVN Complaints
          </h2>
          {FAQS.map((f, i) => (
            <div key={i} className="p-4 rounded-sm board-panel">
              <h3 className="text-sm font-semibold text-foreground flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                <span>{f.q}</span>
              </h3>
              <p className="text-xs text-neutral-400 mt-1.5 pl-6 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
