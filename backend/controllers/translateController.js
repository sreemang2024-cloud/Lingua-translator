import db from '../db/db.js';
import { googleTranslate } from '../services/googleTranslate.js';
import { myMemoryTranslate } from '../services/myMemoryTranslate.js';
import { detectLanguage } from '../services/detectLanguage.js';
import { isValidLanguageCode } from '../data/languages.js';

const insertTranslation = db.prepare(`
  INSERT INTO translations
    (user_id, guest_id, mode, source_lang, target_lang, detected_lang, source_text, translated_text, provider)
  VALUES (@userId, @guestId, @mode, @sourceLang, @targetLang, @detectedLang, @sourceText, @translatedText, @provider)
`);

export async function translateText(req, res) {
  try {
    const { text, sourceLang = 'auto', targetLang, mode = 'text' } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'text is required' });
    }
    if (!targetLang || !isValidLanguageCode(targetLang)) {
      return res.status(400).json({ error: 'A valid targetLang is required' });
    }
    if (sourceLang !== 'auto' && !isValidLanguageCode(sourceLang)) {
      return res.status(400).json({ error: 'sourceLang is not a supported language code' });
    }
    if (!['text', 'voice_to_text', 'voice_to_voice'].includes(mode)) {
      return res.status(400).json({ error: 'Invalid mode' });
    }

    let effectiveSource = sourceLang;
    let detected = null;

    if (sourceLang === 'auto') {
      detected = detectLanguage(text);
      effectiveSource = detected || 'en';
    }

    const hasGoogleKey = Boolean(process.env.GOOGLE_TRANSLATE_API_KEY);
    let result;

    try {
      result = hasGoogleKey
        ? await googleTranslate({ text, sourceLang: sourceLang === 'auto' ? 'auto' : effectiveSource, targetLang })
        : await myMemoryTranslate({ text, sourceLang: effectiveSource, targetLang });
    } catch (providerErr) {
      // Graceful degrade: if Google fails (bad key, quota), fall back to MyMemory
      // rather than surfacing a dead button to the user.
      if (hasGoogleKey) {
        result = await myMemoryTranslate({ text, sourceLang: effectiveSource, targetLang });
      } else {
        throw providerErr;
      }
    }

    if (result.detectedLang) detected = result.detectedLang;

    insertTranslation.run({
      userId: req.userId,
      guestId: req.userId ? null : req.guestId,
      mode,
      sourceLang: effectiveSource,
      targetLang,
      detectedLang: detected,
      sourceText: text,
      translatedText: result.translatedText,
      provider: result.provider,
    });

    res.json({
      translatedText: result.translatedText,
      detectedLang: detected,
      sourceLang: effectiveSource,
      targetLang,
      provider: result.provider,
    });
  } catch (err) {
    console.error('[translateText]', err.message);
    res.status(502).json({ error: 'Translation provider is unavailable right now. Please try again.' });
  }
}
