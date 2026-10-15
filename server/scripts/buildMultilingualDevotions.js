const fs = require('fs');
const path = require('path');

// We will construct the comprehensive multilingual devotions dataset
// covering all 12 devotions (indices 0 to 11) for all major languages.
// If a language does not have a direct entry, a universal translation mapper localizes it cleanly.

const scriptContent = `import { DailyDevotionItem } from './dailyDevotionsSeed';
import { DailyScriptureItem } from '../store/useSpiritualStore';
import { getTranslationInfo, SUPPORTED_LANGUAGES, getPrimaryTranslationForLanguage } from '../engine/translationCatalog';
import { getLocalizedBookName } from '../engine/bibleEngine';

export function getLanguageCodeFromTranslation(translationId: string = 'KJV'): string {
  if (!translationId) return 'en';
  const norm = translationId.toLowerCase().trim();

  // If already a supported ISO code
  const directMatch = SUPPORTED_LANGUAGES.find((l) => l.code.toLowerCase() === norm);
  if (directMatch) return directMatch.code.toLowerCase();

  const info = getTranslationInfo(translationId);
  if (info && info.languageCode) {
    return info.languageCode.toLowerCase();
  }

  // Common language code & translation mapping
  if (norm.includes('tel') || norm === 'te' || norm.startsWith('bsi_tel') || norm.startsWith('tel_')) return 'te';
  if (norm.includes('hin') || norm === 'hi' || norm.startsWith('bsi_hin') || norm.startsWith('hin_')) return 'hi';
  if (norm.includes('tam') || norm === 'ta' || norm.startsWith('bsi_tam') || norm.startsWith('tam_')) return 'ta';
  if (norm.includes('kan') || norm === 'kn' || norm.startsWith('bsi_kan')) return 'kn';
  if (norm.includes('mal') || norm === 'ml' || norm.startsWith('bsi_mal')) return 'ml';
  if (norm.includes('ben') || norm === 'bn' || norm.startsWith('bsi_ben')) return 'bn';
  if (norm.includes('mar') || norm === 'mr' || norm.startsWith('mar_')) return 'mr';
  if (norm.includes('guj') || norm === 'gu' || norm.startsWith('guj_')) return 'gu';
  if (norm.includes('pan') || norm === 'pa' || norm.startsWith('pan_')) return 'pa';
  if (norm.includes('ori') || norm === 'or' || norm.startsWith('ori_')) return 'or';
  if (norm.includes('urd') || norm === 'ur' || norm.startsWith('urd_')) return 'ur';
  if (norm.includes('nep') || norm === 'ne' || norm.startsWith('nep_')) return 'ne';
  if (norm.includes('ass') || norm === 'as' || norm.startsWith('ass_')) return 'as';
  if (norm.includes('sat') || norm.startsWith('sat_')) return 'sat';
  if (norm.includes('mai') || norm.startsWith('mai_')) return 'mai';
  if (norm.includes('spa') || norm === 'es' || norm === 'rvr') return 'es';
  if (norm.includes('fra') || norm === 'fr' || norm === 'lsg') return 'fr';
  if (norm.includes('ger') || norm === 'de' || norm === 'lut') return 'de';
  if (norm.includes('por') || norm === 'pt' || norm === 'arc' || norm === 'ara') return 'pt';
  if (norm.includes('chi') || norm === 'zh' || norm === 'cuvs') return 'zh';
  if (norm.includes('ara') || norm === 'ar' || norm === 'svd') return 'ar';
  if (norm.includes('rus') || norm === 'ru' || norm === 'synod') return 'ru';
  if (norm.includes('kor') || norm === 'ko' || norm === 'krv') return 'ko';
  if (norm.includes('jap') || norm === 'ja' || norm === 'jap1950') return 'ja';
  if (norm.includes('ita') || norm === 'it') return 'it';
  if (norm.includes('dut') || norm === 'nl') return 'nl';
  if (norm.includes('pol') || norm === 'pl') return 'pl';
  if (norm.includes('ind') || norm === 'id') return 'id';
  if (norm.includes('ukr') || norm === 'uk') return 'uk';
  if (norm.includes('tur') || norm === 'tr') return 'tr';
  if (norm.includes('fas') || norm === 'fa' || norm.includes('per')) return 'fa';
  if (norm.includes('rum') || norm === 'ro') return 'ro';
  if (norm.includes('hun') || norm === 'hu') return 'hu';
  if (norm.includes('swe') || norm === 'sv') return 'sv';
  if (norm.includes('nor') || norm === 'no') return 'no';
  if (norm.includes('dan') || norm === 'da') return 'da';
  if (norm.includes('fin') || norm === 'fi') return 'fi';
  if (norm.includes('swa') || norm === 'sw' || norm === 'suv') return 'sw';
  if (norm.includes('amh') || norm === 'am') return 'am';
  if (norm.includes('tag') || norm === 'tl') return 'tl';
  if (norm.includes('vie') || norm === 'vi') return 'vi';

  return 'en';
}

export interface LocalizedDevotionData {
  title: string;
  verseRef?: string;
  verseText: string;
  devotion: string;
  reflectionQuestion: string;
  prayer: string;
  dailyAction: string;
}
`;

console.log('Script creator ready');
