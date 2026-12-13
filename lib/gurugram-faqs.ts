export interface GurugramFaqItem {
  id: string;
  question: string;
  paragraphs: string[];
  answer: string;
}

export const GURUGRAM_FAQS: GurugramFaqItem[] = [
  {
    id: 'why-power-cut-gurugram-today',
    question: 'Why is there a power cut in Gurugram today?',
    paragraphs: [
      "The actual reason for a specific power cut depends on DHBVN's feeder remarks in the live outage table above. In general, power interruptions can happen due to scheduled maintenance, feeder tripping, transformer faults, cable or overhead line damage, or substation issues — but a general possibility is not a confirmed cause for today's outage.",
      'Check the Reason / Remarks column next to your feeder above to see whether DHBVN has reported a cause. If no remark is shown, the cause has not been specified in the feed.',
      'If your area is not listed, the fault may be limited to a local transformer, distribution cable, or individual connection rather than a feeder-level outage. You can report the fault to DHBVN on 1912 or 1800-180-4334.',
    ],
    answer:
      "The actual reason for a specific power cut depends on DHBVN's feeder remarks in the live outage table above. In general, power interruptions can happen due to scheduled maintenance, feeder tripping, transformer faults, cable or overhead line damage, or substation issues — but a general possibility is not a confirmed cause for today's outage. Check the Reason / Remarks column next to your feeder above to see whether DHBVN has reported a cause. If no remark is shown, the cause has not been specified in the feed. If your area is not listed, the fault may be limited to a local transformer, distribution cable, or individual connection rather than a feeder-level outage. You can report the fault to DHBVN on 1912 or 1800-180-4334.",
  },
  {
    id: 'when-electricity-come-back-gurugram',
    question: 'When will electricity come back in Gurugram?',
    paragraphs: [
      'Restoration times are shown using the Expected Restoration Time (ERT) reported in DHBVN’s operational feed. When DHBVN enters an ERT for a feeder, it appears alongside that outage above.',
      'Any ERT displayed is an estimate, not a guarantee that supply will resume at that exact minute. If the ERT reads "Not specified", DHBVN has not provided a restoration estimate in the current feed record.',
      'For a connection-specific restoration update, contact DHBVN on 1912 or 1800-180-4334 with your locality and complaint docket number.',
    ],
    answer:
      'Restoration times are shown using the Expected Restoration Time (ERT) reported in DHBVN’s operational feed. When DHBVN enters an ERT for a feeder, it appears alongside that outage above. Any ERT displayed is an estimate, not a guarantee that supply will resume at that exact minute. If the ERT reads "Not specified", DHBVN has not provided a restoration estimate in the current feed record. For a connection-specific restoration update, contact DHBVN on 1912 or 1800-180-4334 with your locality and complaint docket number.',
  },
  {
    id: 'when-electricity-expected-back-my-area',
    question: 'When is electricity expected to come back in my area?',
    paragraphs: [
      'Use the search bar above the division list and type your sector, colony, village, or feeder name (for example, "sector 57", "dlf", or "sohna") to filter matching feeders immediately.',
      'If your locality appears under an active outage, check its Start Time, Areas Affected, Remarks, and Expected Restoration Time (ERT) for the latest available status.',
      'If no matching feeder outage is listed, the tracker cannot confirm power availability at your property — local fuse, cable, or transformer faults only show up when reported to DHBVN on 1912.',
    ],
    answer:
      'Use the search bar above the division list and type your sector, colony, village, or feeder name (for example, "sector 57", "dlf", or "sohna") to filter matching feeders immediately. If your locality appears under an active outage, check its Start Time, Areas Affected, Remarks, and Expected Restoration Time (ERT) for the latest available status. If no matching feeder outage is listed, the tracker cannot confirm power availability at your property — local fuse, cable, or transformer faults only show up when reported to DHBVN on 1912.',
  },
];
