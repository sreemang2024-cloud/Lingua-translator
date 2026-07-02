import db from '../db/db.js';

export function getAllLanguages() {
  return db
    .prepare('SELECT code, name, native_name AS nativeName, speech_locale AS speechLocale, supports_tts AS supportsTts FROM languages ORDER BY name ASC')
    .all();
}

export function isValidLanguageCode(code) {
  if (!code) return false;
  const row = db.prepare('SELECT 1 FROM languages WHERE code = ?').get(code);
  return Boolean(row);
}
