# Lingua — Language Translator

## Folder structure
```
translator-app/
├── backend/               Express API (translation proxy + SQLite)
│   ├── controllers/
│   ├── data/
│   ├── db/                schema.sql (relational schema) + db.js
│   ├── middleware/
│   ├── routes/
│   ├── services/          googleTranslate.js, myMemoryTranslate.js, detectLanguage.js
│   ├── server.js
│   └── .env                ← add your API key here
└── frontend/               React + Vite
    └── src/
        ├── components/
        ├── hooks/
        └── lib/
```

## Requirements
- Node.js **22.5+** (backend uses the built-in `node:sqlite`, no native build step)

## 1. Backend setup
```
cd backend
npm install
npm run dev
```
Runs on `http://localhost:5050`. Works immediately with **zero configuration** — it auto-falls back to the free MyMemory translation API.

To upgrade to Google Cloud Translation later, open `backend/.env` and set:
```
GOOGLE_TRANSLATE_API_KEY=your_real_key_here
```
No code changes needed — the server switches providers automatically on restart.

## 2. Frontend setup
Open a second terminal:
```
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`.

## 3. Open the app
Visit `http://localhost:5173` in Chrome, Edge, or Safari (required for the Web Speech API — voice features won't work in Firefox).

## Notes
- Voice-to-text and voice-to-voice run entirely in the browser via the native Web Speech API — no key needed.
- Text translation and language auto-detect run through the backend proxy — the API key never reaches the browser.
- SQLite database file is created automatically at `backend/db/translator.sqlite` on first run.
- Guest sessions are tracked via an httpOnly cookie, so history/favorites work without login.
