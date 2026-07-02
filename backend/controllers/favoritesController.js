import db from '../db/db.js';
import { isValidLanguageCode } from '../data/languages.js';

export function listFavorites(req, res) {
  const rows = db
    .prepare(`
      SELECT id, source_lang AS sourceLang, target_lang AS targetLang,
             source_text AS sourceText, translated_text AS translatedText,
             created_at AS createdAt
      FROM favorites
      WHERE (user_id = @userId) OR (guest_id = @guestId AND @userId IS NULL)
      ORDER BY created_at DESC
    `)
    .all({ userId: req.userId, guestId: req.guestId });

  res.json({ favorites: rows });
}

export function createFavorite(req, res) {
  const { sourceLang, targetLang, sourceText, translatedText } = req.body;

  if (!sourceLang || !isValidLanguageCode(sourceLang)) {
    return res.status(400).json({ error: 'A valid sourceLang is required' });
  }
  if (!targetLang || !isValidLanguageCode(targetLang)) {
    return res.status(400).json({ error: 'A valid targetLang is required' });
  }
  if (!sourceText?.trim() || !translatedText?.trim()) {
    return res.status(400).json({ error: 'sourceText and translatedText are required' });
  }

  const info = db
    .prepare(`
      INSERT INTO favorites (user_id, guest_id, source_lang, target_lang, source_text, translated_text)
      VALUES (@userId, @guestId, @sourceLang, @targetLang, @sourceText, @translatedText)
    `)
    .run({
      userId: req.userId,
      guestId: req.userId ? null : req.guestId,
      sourceLang,
      targetLang,
      sourceText,
      translatedText,
    });

  res.status(201).json({ id: info.lastInsertRowid });
}

export function deleteFavorite(req, res) {
  const { id } = req.params;
  const info = db
    .prepare(`
      DELETE FROM favorites
      WHERE id = @id AND ((user_id = @userId) OR (guest_id = @guestId AND @userId IS NULL))
    `)
    .run({ id, userId: req.userId, guestId: req.guestId });

  if (info.changes === 0) return res.status(404).json({ error: 'Favorite not found' });
  res.json({ ok: true });
}
