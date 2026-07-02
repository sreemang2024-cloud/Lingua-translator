import fetch from 'node-fetch';

const ENDPOINT = 'https://translation.googleapis.com/language/translate/v2';

/**
 * Premium provider. Activates automatically once GOOGLE_TRANSLATE_API_KEY
 * is present in backend/.env — no code changes required.
 */
export async function googleTranslate({ text, sourceLang, targetLang }) {
  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
  if (!apiKey) throw new Error('GOOGLE_TRANSLATE_API_KEY is not set');

  const body = {
    q: text,
    target: targetLang,
    format: 'text',
  };
  if (sourceLang && sourceLang !== 'auto') body.source = sourceLang;

  const res = await fetch(`${ENDPOINT}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.error?.message || `Google Translate request failed (${res.status})`);
  }

  const translation = data?.data?.translations?.[0];
  if (!translation) throw new Error('Google Translate returned no translation');

  return {
    translatedText: decodeHtml(translation.translatedText),
    detectedLang: translation.detectedSourceLanguage || null,
    provider: 'google',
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
