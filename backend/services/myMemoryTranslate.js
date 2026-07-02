import fetch from 'node-fetch';

const ENDPOINT = 'https://api.mymemory.translated.net/get';

/**
 * Free, keyless fallback provider. Used automatically whenever
 * GOOGLE_TRANSLATE_API_KEY is not set, so the app is fully functional
 * before a paid key is added.
 */
export async function myMemoryTranslate({ text, sourceLang, targetLang }) {
  const langpair = `${sourceLang}|${targetLang}`;
  const params = new URLSearchParams({ q: text, langpair });

  if (process.env.MYMEMORY_CONTACT_EMAIL) {
    params.set('de', process.env.MYMEMORY_CONTACT_EMAIL);
  }

  const res = await fetch(`${ENDPOINT}?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`MyMemory request failed with status ${res.status}`);
  }

  const data = await res.json();

  if (!data?.responseData?.translatedText) {
    throw new Error('MyMemory returned an empty translation');
  }

  if (data.responseStatus && Number(data.responseStatus) >= 400) {
    throw new Error(data.responseDetails || 'MyMemory translation error');
  }

  return {
    translatedText: decodeHtml(data.responseData.translatedText),
    provider: 'mymemory',
  };
}

function decodeHtml(str) {
  return str
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}
