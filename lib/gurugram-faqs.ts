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
      'Power cuts in Gurugram can occur because of scheduled maintenance, feeder tripping, transformer faults, damaged electricity cables or overhead lines, and problems at distribution substations. The actual reason depends on the location and the equipment affected.',
      'To check whether an outage has been reported in your area, search for your sector, colony, village or feeder in the live DHBVN power-cut tracker above. If an interruption is recorded, check the affected-area details, outage start time and remarks for any information about the cause.',
      'If your area is not listed, the interruption may be limited to a local transformer, distribution cable or individual electricity connection. Not every household-level fault appears in feeder-level outage records. You can report the problem to DHBVN by calling 1912 or 1800-180-4334.',
    ],
    answer:
      'Power cuts in Gurugram can occur because of scheduled maintenance, feeder tripping, transformer faults, damaged electricity cables or overhead lines, and problems at distribution substations. The actual reason depends on the location and the equipment affected. To check whether an outage has been reported in your area, search for your sector, colony, village or feeder in the live DHBVN power-cut tracker above. If an interruption is recorded, check the affected-area details, outage start time and remarks for any information about the cause. If your area is not listed, the interruption may be limited to a local transformer, distribution cable or individual electricity connection. Not every household-level fault appears in feeder-level outage records. You can report the problem to DHBVN by calling 1912 or 1800-180-4334.',
  },
  {
    id: 'when-electricity-come-back-gurugram',
    question: 'When will electricity come back in Gurugram?',
    paragraphs: [
      'The time electricity returns in Gurugram depends on the type of fault and the repairs required. If DHBVN has provided an Expected Restoration Time (ERT) for an affected feeder, you can check it in the live power-cut information above.',
      'If the ERT is displayed as "Not specified" or is unavailable, a restoration estimate has not been provided in the displayed outage record. Check the latest remarks and last-updated time for any new information. An estimated restoration time, when available, is not a guarantee that supply will return at exactly that time.',
      'For a more specific update, contact DHBVN on 1912 or 1800-180-4334 and provide your locality, feeder details if known, and complaint number. Ask the complaint centre for the likely restoration time.',
    ],
    answer:
      'The time electricity returns in Gurugram depends on the type of fault and the repairs required. If DHBVN has provided an Expected Restoration Time (ERT) for an affected feeder, you can check it in the live power-cut information above. If the ERT is displayed as "Not specified" or is unavailable, a restoration estimate has not been provided in the displayed outage record. Check the latest remarks and last-updated time for any new information. An estimated restoration time, when available, is not a guarantee that supply will return at exactly that time. For a more specific update, contact DHBVN on 1912 or 1800-180-4334 and provide your locality, feeder details if known, and complaint number. Ask the complaint centre for the likely restoration time.',
  },
  {
    id: 'when-electricity-expected-back-my-area',
    question: 'When is electricity expected to come back in my area?',
    paragraphs: [
      'To check when electricity is expected to return in your area of Gurugram, search for your sector, colony, village or feeder name in the live outage tracker above.',
      'If your area is listed under an active power cut, check the outage start time, affected-area details, latest remarks and Expected Restoration Time (ERT), if available. These details help you understand the reported interruption and the latest restoration estimate.',
      'If your area is not listed or no restoration time is shown, the tracker cannot confirm when your particular connection will receive electricity. The issue may be local or the restoration estimate may not yet have been updated. Contact DHBVN on 1912 to register a complaint and request the latest update.',
    ],
    answer:
      'To check when electricity is expected to return in your area of Gurugram, search for your sector, colony, village or feeder name in the live outage tracker above. If your area is listed under an active power cut, check the outage start time, affected-area details, latest remarks and Expected Restoration Time (ERT), if available. These details help you understand the reported interruption and the latest restoration estimate. If your area is not listed or no restoration time is shown, the tracker cannot confirm when your particular connection will receive electricity. The issue may be local or the restoration estimate may not yet have been updated. Contact DHBVN on 1912 to register a complaint and request the latest update.',
  },
];
