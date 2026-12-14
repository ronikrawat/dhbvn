export interface DistrictFaqItem {
  question: string;
  paragraphs: string[];
  answer: string;
}

interface DistrictFaqSeed {
  name: string;
  divisions: string;
  searchExamples: string;
  noCatalog?: boolean;
  ruralNote: string;
}

const DISTRICT_SEEDS: Record<string, DistrictFaqSeed> = {
  Jind: {
    name: 'Jind',
    divisions: 'Jind, Narwana, and Safidon divisions (including Julana, Uchana, and Urban Estate)',
    searchExamples: '"urban estate", "narwana", "safidon", or "julana"',
    ruralNote: 'Both urban DS feeders and rural/agriculture (AP) feeders operate across Jind district, so restoration timelines under Haryana RTS rules differ between city and village lines.',
  },
  Fatehabad: {
    name: 'Fatehabad',
    divisions: 'Fatehabad and Tohana divisions (including Ratia, Bhattu, Bhuna, and Jakhal)',
    searchExamples: '"sector 3", "tohana", "ratia", or "bhattu"',
    ruralNote: 'Rural and town feeders across Fatehabad follow different Haryana Right to Service (RTS) restoration windows depending on whether the fault is urban or rural.',
  },
  Sirsa: {
    name: 'Sirsa',
    divisions: 'City Sirsa, S/U Sirsa, and Dabwali divisions (including Kalanwali, Rori, Ding, and I/A Sirsa)',
    searchExamples: '"sector 20", "dabwali", "kalanwali", or "rania"',
    ruralNote: 'Large rural and agricultural belts around Sirsa and Dabwali can take longer to patrol than urban feeders when overhead lines trip.',
  },
  Hisar: {
    name: 'Hisar',
    divisions: 'No. 1 Hisar, No. 2 Hisar, and Hansi divisions (including Civil Hisar, Model Town, Adampur, and Narnaund)',
    searchExamples: '"model town", "sector 14", "urban estate", or "hansi"',
    ruralNote: 'City feeders (Model Town, Sectors 13–21) and rural/Hansi feeders are tracked separately; actual restoration depends on fault severity.',
  },
  Bhiwani: {
    name: 'Bhiwani',
    divisions: 'City Bhiwani and S/U Bhiwani divisions (including Tosham and Bawani Khera)',
    searchExamples: '"sector 13", "tosham", "bawani khera", or "bhiwani"',
    ruralNote: 'Urban sectors in Bhiwani and rural Tosham/Bawani Khera lines carry different RTS restoration timelines depending on the fault category.',
  },
  Mahendargarh: {
    name: 'Mahendargarh',
    divisions: 'Narnaul, Mahendragarh, and Kanina sub-divisions (including Ateli and Satnali)',
    searchExamples: '"narnaul", "m.garh", "kanina", or "ateli"',
    ruralNote: 'Note that DHBVN groups Mahendargarh feeder catalogs under the Narnaul circle; rural and town feeders have distinct RTS restoration limits.',
  },
  Rewari: {
    name: 'Rewari',
    divisions: 'Rewari, Dharuhera, and Kosli divisions (including Bawal and City Rewari sectors)',
    searchExamples: '"dharuhera", "bawal", "sector 3", or "kosli"',
    ruralNote: 'Industrial feeders in Dharuhera/IMT Bawal and residential sectors in Rewari City are tracked here alongside rural Kosli lines.',
  },
  Nuh: {
    name: 'Nuh',
    divisions: 'Nuh, Firozpur Jhirka, Nagina, and Punhana areas',
    searchExamples: '"nuh", "punhana", "firozpur", or your feeder name',
    noCatalog: true,
    ruralNote: 'Many feeders in Nuh serve rural and semi-urban pockets where overhead line patrolling can take longer under Haryana RTS timelines.',
  },
  Palwal: {
    name: 'Palwal',
    divisions: 'Palwal, S/U Palwal, and Hodal divisions (including HUDA Sector 2 and Hassanpur)',
    searchExamples: '"sector-02", "hodal", "palwal", or "hassanpur"',
    ruralNote: 'Urban Sector-2/Palwal lines and rural Hodal/Hassanpur feeders follow separate urban vs. rural RTS restoration standards.',
  },
  'Charkhi Dadri': {
    name: 'Charkhi Dadri',
    divisions: 'Charkhi Dadri city, Badhra, and Atela Kalan areas',
    searchExamples: '"dadri", "badhra", or your feeder name',
    noCatalog: true,
    ruralNote: 'Town and rural feeders across Charkhi Dadri follow Haryana RTS restoration standards based on fault category and urban/rural classification.',
  },
};

export function getDistrictFaqs(districtName?: string): DistrictFaqItem[] {
  if (!districtName) return [];
  const seed = DISTRICT_SEEDS[districtName];
  if (!seed) return [];

  const q1Paragraphs = [
    `The actual reason for any active outage in ${seed.name} depends on DHBVN's remarks in the live table above. In general, interruptions across ${seed.divisions} can happen due to scheduled maintenance, feeder tripping, transformer faults, or line/cable damage — but general possibilities are not a confirmed cause for a specific outage.`,
    `Check the Reason column next to your feeder above to see whether DHBVN has reported a cause. If no remark is shown, the reason has not been specified in the current feed.`,
    `If your locality is not listed, the problem may be confined to a local distribution transformer, service cable, or individual meter rather than a feeder-level outage. Report individual faults to DHBVN on 1912 or 1800-180-4334.`,
  ];

  const q2Paragraphs = [
    `Restoration estimates in ${seed.name} come from the Expected Restoration Time (ERT) field in DHBVN's operational feed. When DHBVN provides an ERT for an affected feeder, it is shown directly in the outage row above.`,
    `Any ERT shown is an estimate, not a guarantee of exact restoration. If the ERT displays "Not specified", no restoration estimate is available in the current feed record. ${seed.ruralNote}`,
    `For a connection-specific update, call 1912 or 1800-180-4334 with your consumer account number and complaint docket.`,
  ];

  const q3Paragraphs = seed.noCatalog
    ? [
        `DHBVN does not publish a separate feeder catalog for ${seed.name}, so all currently reported live outages appear under the "Others" group in the board above.`,
        `Expand "Others" or type ${seed.searchExamples} in the search bar to filter matching feeders, affected areas, start times, remarks, and any available ERT.`,
        `If no matching outage appears, this tracker cannot confirm power supply at your premises — local fuse or transformer faults only appear once reported to DHBVN on 1912.`,
      ]
    : [
        `Use the search bar above the division list and type ${seed.searchExamples} to filter matching feeders across ${seed.name} immediately.`,
        `When your area appears under an active outage, check its Start Time, Areas Affected, Reason, and Expected Restoration Time (ERT) for the latest available status.`,
        `If no matching feeder outage is listed, the tracker cannot confirm electricity availability at your individual property — localized transformer or cable faults must be reported to DHBVN on 1912.`,
      ];

  return [
    {
      question: `Why is there a power cut in ${seed.name} today?`,
      paragraphs: q1Paragraphs,
      answer: q1Paragraphs.join(' '),
    },
    {
      question: `When will electricity come back in ${seed.name}?`,
      paragraphs: q2Paragraphs,
      answer: q2Paragraphs.join(' '),
    },
    {
      question: `How do I check ${seed.name} power cut status for my area or feeder?`,
      paragraphs: q3Paragraphs,
      answer: q3Paragraphs.join(' '),
    },
  ];
}
