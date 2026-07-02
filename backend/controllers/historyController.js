import db from '../db/db.js';

export function listHistory(req, res) {
  const rows = db
    .prepare(`
      SELECT id, mode, source_lang AS sourceLang, target_lang AS targetLang,
             detected_lang AS detectedLang, source_text AS sourceText,
             translated_text AS translatedText, provider, created_at AS createdAt
      FROM translations
      WHERE (user_id = @userId) OR (guest_id = @guestId AND @userId IS NULL)
      ORDER BY created_at DESC
      LIMIT 50
    `)
    .all({ userId: req.userId, guestId: req.guestId });

  res.json({ history: rows });
}

export function clearHistory(req, res) {
  db.prepare(`
    DELETE FROM translations
    WHERE (user_id = @userId) OR (guest_id = @guestId AND @userId IS NULL)
  `).run({ userId: req.userId, guestId: req.guestId });

  res.json({ ok: true });
}

export function deleteHistoryItem(req, res) {
  const { id } = req.params;
  const info = db
    .prepare(`
      DELETE FROM translations
      WHERE id = @id AND ((user_id = @userId) OR (guest_id = @guestId AND @userId IS NULL))
    `)
    .run({ id, userId: req.userId, guestId: req.guestId });

  if (info.changes === 0) return res.status(404).json({ error: 'History item not found' });
  res.json({ ok: true });
}
