import { franc } from 'franc-min';

// franc returns ISO 639-3. Map the subset we support down to ISO 639-1.
const FRANC_TO_639_1 = {
  eng: 'en', hin: 'hi', spa: 'es', fra: 'fr', deu: 'de', ita: 'it',
  por: 'pt', rus: 'ru', jpn: 'ja', kor: 'ko', cmn: 'zh', zho: 'zh',
  arb: 'ar', ben: 'bn', tam: 'ta', tel: 'te', urd: 'ur', tur: 'tr',
  nld: 'nl', pol: 'pl', vie: 'vi', tha: 'th', ind: 'id', swe: 'sv',
  ell: 'el',
};

/**
 * Lightweight, offline, keyless language detection used when a mode's
 * source language is set to "auto". No external API involved.
 */
export function detectLanguage(text) {
  const code3 = franc(text, { minLength: 3 });
  if (code3 === 'und') return null;
  return FRANC_TO_639_1[code3] || null;
}
