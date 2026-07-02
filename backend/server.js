import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';

import { guestIdentity } from './middleware/guest.js';
import translateRouter from './routes/translate.js';
import historyRouter from './routes/history.js';
import favoritesRouter from './routes/favorites.js';
import languagesRouter from './routes/languages.js';

const app = express();
const PORT = process.env.PORT || 5050;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use(morgan('dev'));
app.use(guestIdentity);

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    provider: process.env.GOOGLE_TRANSLATE_API_KEY ? 'google' : 'mymemory',
  });
});

app.use('/api/languages', languagesRouter);
app.use('/api/translate', translateRouter);
app.use('/api/history', historyRouter);
app.use('/api/favorites', favoritesRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Lingua backend running on http://localhost:${PORT}`);
  console.log(`Active provider: ${process.env.GOOGLE_TRANSLATE_API_KEY ? 'Google Cloud Translation' : 'MyMemory (free fallback)'}`);
});
