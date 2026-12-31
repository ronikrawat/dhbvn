import type { DHBVNData } from './dhbvn-api';

const DISTRICT_HI: Record<string, string> = {
  Faridabad: 'फरीदाबाद',
  Gurugram: 'गुरुग्राम (गुड़गांव)',
  Hisar: 'हिसार',
  Bhiwani: 'भिवानी',
  Rewari: 'रेवाड़ी',
  Sirsa: 'सिरसा',
  Jind: 'जींद',
  Palwal: 'पलवल',
  Fatehabad: 'फतेहाबाद',
  Mahendargarh: 'महेंद्रगढ़ (नारनौल)',
  Nuh: 'नूंह',
  'Charkhi Dadri': 'चरखी दादरी',
};

export interface HindiDistrictSummary {
  districtHi: string;
  headline: string;
  statusLine: string;
  helplineLine: string;
}

/**
 * Generates native Hindi (Devanagari) live status copy for district pages
 * to improve CTR and relevance for Hindi search queries ("लाइट कब आएगी").
 */
export function buildHindiDistrictSummary(
  districtName: string,
  outages: DHBVNData[]
): HindiDistrictSummary {
  const districtHi = DISTRICT_HI[districtName] ?? districtName;

  if (!outages || outages.length === 0) {
    return {
      districtHi,
      headline: `आज ${districtHi} में बिजली कटौती की स्थिति — लाइट कब आएगी?`,
      statusLine: `अभी DHBVN लाइव फीड में ${districtHi} के किसी मुख्य 11kV/33kV फीडर पर सक्रिय बिजली कटौती दर्ज नहीं है। यदि आपके क्षेत्र में लाइट नहीं है, तो यह स्थानीय ट्रांसफार्मर या केबल फॉल्ट हो सकता है।`,
      helplineLine: `हर 5 मिनट में अपडेट · शिकायत व सही समय जानने के लिए DHBVN टोल-फ्री नंबर 1912 या 1800-180-4334 पर कॉल करें।`,
    };
  }

  const top = outages[0];
  const areas = top.areas && top.areas.length > 0 ? top.areas.slice(0, 3).join(', ') : top.feeder;
  const eta =
    top.restoration_time && top.restoration_time.trim()
      ? `अनुमानित बहाली समय: ${top.restoration_time}`
      : 'अनुमानित समय अभी उपलब्ध नहीं है';

  return {
    districtHi,
    headline: `आज ${districtHi} में बिजली कटौती की स्थिति — लाइट कब आएगी?`,
    statusLine: `अभी DHBVN लाइव फीड में ${districtHi} के ${outages.length} फीडर पर बिजली कटौती सक्रिय है (प्रमुख क्षेत्र: ${areas})। ${eta}।`,
    helplineLine: `हर 5 मिनट में अपडेट · ताज़ा जानकारी या शिकायत के लिए DHBVN हेल्पलाइन 1912 पर कॉल करें।`,
  };
}
