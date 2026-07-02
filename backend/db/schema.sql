-- =====================================================================
-- LINGUA :: relational schema
-- SQLite dialect. Guest/authenticated hybrid model (same pattern used
-- for session-scoped data): every writable table carries a nullable
-- user_id AND a guest_id, exactly one of which is populated.
-- =====================================================================

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------
-- users: optional accounts. The app is fully usable as a guest;
-- creating an account just persists history/favorites across devices.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name  TEXT NOT NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------------------------------------------------------------------
-- languages: static reference/lookup table. Drives every language
-- selector in the UI and validates codes used elsewhere.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS languages (
  code          TEXT PRIMARY KEY,       -- ISO 639-1, e.g. 'en'
  name          TEXT NOT NULL,          -- English name, e.g. 'English'
  native_name   TEXT NOT NULL,          -- Native script, e.g. 'हिन्दी'
  speech_locale TEXT,                   -- BCP-47 locale for Web Speech API, e.g. 'en-US'
  supports_tts  INTEGER NOT NULL DEFAULT 1
);

-- ---------------------------------------------------------------------
-- translations: append-only log of every translation performed,
-- across all three modes. Powers the History section.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS translations (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id          INTEGER REFERENCES users(id) ON DELETE CASCADE,
  guest_id         TEXT,
  mode             TEXT NOT NULL CHECK (mode IN ('text', 'voice_to_text', 'voice_to_voice')),
  source_lang      TEXT NOT NULL REFERENCES languages(code),
  target_lang      TEXT NOT NULL REFERENCES languages(code),
  detected_lang    TEXT REFERENCES languages(code),
  source_text      TEXT NOT NULL,
  translated_text  TEXT NOT NULL,
  provider         TEXT NOT NULL DEFAULT 'mymemory',
  created_at       TEXT NOT NULL DEFAULT (datetime('now')),
  CHECK ((user_id IS NULL) <> (guest_id IS NULL) OR (user_id IS NOT NULL AND guest_id IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS idx_translations_owner ON translations (user_id, guest_id, created_at DESC);

-- ---------------------------------------------------------------------
-- favorites: user-curated subset of translation pairs saved for reuse.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS favorites (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id          INTEGER REFERENCES users(id) ON DELETE CASCADE,
  guest_id         TEXT,
  source_lang      TEXT NOT NULL REFERENCES languages(code),
  target_lang      TEXT NOT NULL REFERENCES languages(code),
  source_text      TEXT NOT NULL,
  translated_text  TEXT NOT NULL,
  created_at       TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_favorites_owner ON favorites (user_id, guest_id, created_at DESC);

-- ---------------------------------------------------------------------
-- seed languages
-- ---------------------------------------------------------------------
INSERT OR IGNORE INTO languages (code, name, native_name, speech_locale) VALUES
('en', 'English',    'English',     'en-US'),
('hi', 'Hindi',       'हिन्दी',       'hi-IN'),
('es', 'Spanish',     'Español',     'es-ES'),
('fr', 'French',      'Français',    'fr-FR'),
('de', 'German',      'Deutsch',     'de-DE'),
('it', 'Italian',     'Italiano',    'it-IT'),
('pt', 'Portuguese',  'Português',   'pt-PT'),
('ru', 'Russian',     'Русский',     'ru-RU'),
('ja', 'Japanese',    '日本語',       'ja-JP'),
('ko', 'Korean',      '한국어',       'ko-KR'),
('zh', 'Chinese',     '中文',         'zh-CN'),
('ar', 'Arabic',      'العربية',     'ar-SA'),
('bn', 'Bengali',     'বাংলা',        'bn-IN'),
('ta', 'Tamil',       'தமிழ்',       'ta-IN'),
('te', 'Telugu',      'తెలుగు',       'te-IN'),
('ur', 'Urdu',        'اردو',         'ur-PK'),
('tr', 'Turkish',     'Türkçe',      'tr-TR'),
('nl', 'Dutch',       'Nederlands',  'nl-NL'),
('pl', 'Polish',      'Polski',      'pl-PL'),
('vi', 'Vietnamese',  'Tiếng Việt',  'vi-VN'),
('th', 'Thai',        'ไทย',          'th-TH'),
('id', 'Indonesian',  'Bahasa Indonesia', 'id-ID'),
('sv', 'Swedish',     'Svenska',     'sv-SE'),
('el', 'Greek',       'Ελληνικά',    'el-GR');
